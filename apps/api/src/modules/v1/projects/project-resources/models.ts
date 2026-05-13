import { Prisma, ResourceType } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { idType, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';
import { UnitMeasureEntity } from '../../../v3/unit-measures/unit-measures.models';

export const projectResourceInclude = {
	resource: {
		select: {
			title: true,
			type: true,
			unitPrice: true,
			unitMeasureId: true,
			works: { select: { workId: true, volume: true } },
		},
	},
	orderItems: {
		select: {
			id: true,
			supplyOrderId: true,
			volume: true,
			unitPrice: true,
			supplyOrder: { select: { status: true } },
		},
	},
	work: {
		select: {
			stage: {
				select: { projectId: true, project: { select: { title: true } } },
			},
			factStartedAt: true,
			startedAt: true,
			work: {
				select: {
					title: true,
				},
			},
		},
	},
	supplier: true,
	unitMeasure: true,
} satisfies Prisma.ProjectResourceInclude;

export type ProjectResourceEntityProps = Prisma.ProjectResourceGetPayload<{
	include: typeof projectResourceInclude;
}>;

export const ProjectResourceEntity = Type.Object({
	id: idType(),
	type: t.Reference<ResourceType>('ResourceType', {
		description: 'Тип ресурса',
		examples: Object.values(ResourceType),
	}),
	title: Type.String({
		description: 'Название',
		examples: ['Доска естественной влажности, обрезная 50*200*6000 мм'],
		minLength: 1,
		maxLength: 255,
	}),
	comment: Nullable(
		Type.String({ maxLength: 5000, examples: ['Ростверк (обвязка свай)'] }),
	),
	planVolume: Type.Number({ description: 'Плановый объем ресурса' }),
	actualVolume: Type.Number({ description: 'Фактический объем ресурса' }),
	orderedVolume: Type.Number({ description: 'Заказанный объем ресурса' }),
	deliveredVolume: Type.Number({ description: 'Доставленный объем ресурса' }),

	orderIds: Type.Array(idType({ description: 'Id заказов' })),

	planUnitPrice: Type.Number({ description: 'Стоимость единицы ресурса' }),
	planUnitPriceDifference: Type.Number({
		description: 'Отличие стоимости от справочника',
	}),

	actualUnitPrice: Type.Number({ description: 'Стоимость единицы ресурса' }),
	actualUnitPriceDifference: Type.Number({
		description: 'Отличие стоимости от справочника',
	}),

	planAmount: Type.Number({ description: 'Плановая сумма' }),
	actualAmount: Type.Number({ description: 'Фактическая сумма' }),
	orderedAmount: Type.Number({ description: 'Заказанная сумма' }),

	actualPrice: Type.Number(),

	neededAt: t.Date({ description: 'Дата, к которой требуется ресурс' }),

	isOverhead: Type.Boolean({ default: false }),
	isCanceled: Type.Boolean({ default: false }),

	supplier: t.Nullable(CounterpartyEntity),
	unitMeasure: t.Reference<UnitMeasureEntity>('UnitMeasureEntity'),
	unitMeasureId: idType(),
	workId: idType(),
	workTitle: t.String(),
	projectId: idType(),
	projectTitle: t.String(),
	resourceId: idType(),
	// startedAt:t.Date(),
	// completedAt:t.Date(),
});

export function mapProjectResource({
	planUnitPrice,
	planVolume,
	actualVolume,
	actualUnitPrice,
	supplier,
	resource,
	orderItems,
	...props
}: ProjectResourceEntityProps): typeof ProjectResourceEntity.static {
	return {
		id: props.id,
		resourceId: props.resourceId,
		workId: props.workId,
		workTitle: props.work.work.title,
		projectId: props.work.stage.projectId,
		projectTitle: props.work.stage.project.title,
		title: resource.title,
		type: resource.type,
		comment: props.comment,
		isOverhead: props.isOverhead,
		isCanceled: props.isCanceled,

		planUnitPrice: planUnitPrice.toNumber(),
		planUnitPriceDifference: planUnitPrice.sub(resource.unitPrice).toNumber(),

		actualUnitPrice: actualUnitPrice.toNumber(),
		actualUnitPriceDifference: actualUnitPrice
			.sub(resource.unitPrice)
			.toNumber(),

		actualPrice: props.actualPrice.toNumber(),

		planVolume: planVolume.toNumber(),
		orderedVolume: props.orderedVolume.toNumber(),
		// orderedVolume: orderItems
		// 	.reduce((a, b) => a.add(b.volume), new Prisma.Decimal(0))
		// 	.toNumber(),
		deliveredVolume: orderItems
			.filter((item) => item.supplyOrder.status === 'Done')
			.reduce((a, b) => a.add(b.volume), new Prisma.Decimal(0))
			.toNumber(),
		actualVolume: actualVolume.toNumber(),

		neededAt: props.work.factStartedAt || props.work.startedAt,

		planAmount: planVolume.mul(planUnitPrice).toNumber(),
		actualAmount: actualVolume.mul(actualUnitPrice).toNumber(),
		orderedAmount: orderItems
			.reduce((a, b) => a.add(b.volume.mul(b.unitPrice)), new Prisma.Decimal(0))
			.toNumber(),

		orderIds: orderItems.map((item) => item.supplyOrderId),

		supplier,

		unitMeasure: props.unitMeasure,
		unitMeasureId: resource.unitMeasureId,
	};
}

export const CreateProjectResourceDto = Type.Composite([
	Type.Pick(ProjectResourceEntity, ['resourceId', 'comment'] as const),
	Type.Object({
		unitMeasureId: idType(),
	}),
	Type.Partial(
		Type.Object({
			isInteger: Type.Boolean(),
			supplierId: idType(),
			volume: Type.Number(),
			unitPrice: Type.Number(),
			isOverhead: Type.Boolean({ default: false }),
			isCanceled: Type.Boolean({ default: false }),
			// description: Type.String()
		}),
	),
]);

export const UpdateProjectResourceDto = Type.Partial(
	Type.Composite([
		Type.Pick(CreateProjectResourceDto, [
			'type',
			'comment',
			'volume',
			'unitPrice',
			'unitMeasureId',
			'supplierId',
			'isCanceled',
		] as const),
		Type.Pick(ProjectResourceEntity, ['actualPrice', 'orderedVolume'] as const),
	]),
);
