import { Prisma, ProjectWorkStatus } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { OptionsItemDto, idType, t } from 'src/libs/typebox';
import {
	CreateProjectResourceDto,
	ProjectResourceEntity,
	mapProjectResource,
	projectResourceInclude,
} from 'src/modules/v1/projects/project-resources/models';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';
import { ProjectWorkChecklistItemEntity } from 'src/modules/v2/(projects)/(project-works)/project-work-checklist-items/project-work-checklist-items.models';
import {
	ProjectIssueEntity,
	mapProjectIssue,
	projectIssueInclude,
} from 'src/modules/v2/(projects)/project-issues/project-issues.models';
import { UnitMeasureEntity } from '../../../v3/unit-measures/unit-measures.models';
import {
	ProjectMediaEntity,
	mapProjectMedia,
	projectMediaInclude,
} from '../project-media-files/models';

export const projectWorkInclude = {
	actItems: { select: { workActId: true } },
	work: { select: { title: true, unitPrice: true, unitMeasureId: true } },
	dependentWorks: {
		select: { dependsOnWorkId: true },
	},
	subcontractors: {
		include: {
			subcontractor: true,
		},
	},
	resources: {
		include: projectResourceInclude,
		orderBy: [{ order: 'asc' }, { id: 'asc' }],
	},
	unitMeasure: true,
	checklistItems: true,
	mediaFiles: { include: projectMediaInclude },
	issues: { include: projectIssueInclude },
	stage: { select: { stage: { select: { title: true } } } },
} satisfies Prisma.ProjectWorkInclude;

export type ProjectWorkEntityProps = Prisma.ProjectWorkGetPayload<{
	include: typeof projectWorkInclude;
}>;

export const ProjectWorkEntity = Type.Object({
	id: idType({
		description: 'Идентификатор работы',
	}),
	order: Type.Number({
		description: 'Порядок работы',
	}),
	title: Type.String({
		description: 'Название работы',
	}),
	comment: Nullable(
		Type.String({
			description: 'Описание работы',
			maxLength: 5000,
		}),
	),
	planVolume: Type.Number({
		description: 'Плановый объем работы',
		minimum: 0,
		// default: 0,
	}),
	actualVolume: Type.Number({
		description: 'Фактический объем работы',
		minimum: 0,
		// default: 0,
	}),
	planAmount: Type.Number({
		description: 'Плановая сумма',
	}),
	planResourcesAmount: Type.Number({
		description: 'Плановая сумма',
	}),
	actualAmount: Type.Number({
		description: 'Фактическая сумма',
	}),
	actualResourcesAmount: Type.Number({
		description: 'Фактическая сумма ресурсов',
	}),
	orderedAmount: Type.Number({
		description: 'Заказанная сумма',
	}),
	actualPrice: Type.Number(),
	planWorkPrice: Type.Number(),
	planMaterialPrice: Type.Number(),
	planOtherExpenses: Type.Number(),
	actualWorkPrice: Type.Number(),
	actualMaterialPrice: Type.Number(),
	actualOtherExpenses: Type.Number(),
	planUnitPrice: Type.Number({
		description: 'Плановая стоимость единицы работы',
		minimum: 0,
		// default: 0,
	}),
	actualUnitPrice: Type.Number({
		description: 'Фактическая стоимость единицы работы',
		minimum: 0,
		// default: 0,
	}),
	unitMeasureId: idType(),
	referencesUnitMeasureId: idType(),
	planUnitPriceDifference: Type.Number({
		description:
			'Разница в стоимости единицы работы по сравнению со справочником',
	}),
	actualUnitPriceDifference: Type.Number({
		description:
			'Разница в стоимости единицы работы по сравнению со справочником',
	}),
	stageId: idType({
		description: 'Идентификатор этапа, в рамках которого выполняется работа',
	}),
	stageTitle: Type.String({
		description: 'Название этапа, в рамках которого выполняется работа',
	}),
	workId: idType({
		description: 'Идентификатор работы в справочнике',
	}),
	startedAt: t.Date({
		format: 'date-time',
		description: 'Плановая дата начала работы',
	}),
	factStartedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Фактическая дата начала работы',
		}),
	),
	completedAt: t.Date({
		format: 'date-time',
		description: 'Плановая дата завершения работы',
	}),
	factCompletedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Фактическая дата завершения работы',
		}),
	),
	dependencies: Type.Array(idType(), {
		description: 'Список идентификаторов зависимостей',
	}),
	subcontractors: Type.Array(CounterpartyEntity, {
		description: 'Субподрядчики, участвующие в выполнении работы',
	}),
	status: t.Reference<ProjectWorkStatus>('ProjectWorkStatus', {
		description: 'Статус работы',
	}),
	resources: Type.Array(ProjectResourceEntity, {
		description: 'Список ресурсов, задействованных в работе',
	}),
	unitMeasure: t.Reference<UnitMeasureEntity>('UnitMeasureEntity'),
	checklistItems: Type.Array(ProjectWorkChecklistItemEntity, {
		description: 'Список чек-листов, связанных с работой',
	}),
	mediaFiles: Type.Array(ProjectMediaEntity, {
		description: 'Медиа, связанные с работой',
	}),
	issues: Type.Array(ProjectIssueEntity, {
		description: 'Проблемы, связанные с работой',
	}),
	workActIds: Type.Array(idType()),
	isOverhead: Type.Boolean({ default: false }),
	isCanceled: Type.Boolean({ default: false }),
});

export function mapProjectWork(
	props: ProjectWorkEntityProps,
): typeof ProjectWorkEntity.static {
	const resources = props.resources.map(mapProjectResource);
	return {
		...props,
		title: props.work.title,
		comment: props.comment,
		stageTitle: props.stage.stage.title,
		planUnitPrice: props.planUnitPrice.toNumber(),
		planVolume: props.planVolume.toNumber(),
		actualUnitPrice: props.actualUnitPrice.toNumber(),
		actualVolume: props.actualVolume.toNumber(),
		resources,
		planAmount: resources
			.reduce((a, b) => a.add(b.planAmount), new Decimal(0))
			.add(props.planUnitPrice.mul(props.planVolume))
			.toNumber(),
		planResourcesAmount: resources
			.reduce((a, b) => a.add(b.planAmount), new Decimal(0))
			.toNumber(),
		actualAmount: resources
			.reduce((a, b) => a.add(b.actualAmount), new Decimal(0))
			.add(props.actualUnitPrice.mul(props.actualVolume))
			.toNumber(),
		actualResourcesAmount: resources
			.reduce((a, b) => a.add(b.actualAmount), new Decimal(0))
			.toNumber(),
		actualPrice: props.actualPrice.toNumber(),
		planWorkPrice: props.planWorkPrice.toNumber(),
		planMaterialPrice: props.planMaterialPrice.toNumber(),
		planOtherExpenses: props.planOtherExpenses.toNumber(),
		actualWorkPrice: props.actualWorkPrice.toNumber(),
		actualMaterialPrice: props.actualMaterialPrice.toNumber(),
		actualOtherExpenses: props.actualOtherExpenses.toNumber(),
		orderedAmount: resources
			.reduce((a, b) => a.add(b.orderedAmount), new Decimal(0))
			.toNumber(),
		workActIds: props.actItems.map((item) => item.workActId),
		referencesUnitMeasureId: props.work.unitMeasureId,
		actualUnitPriceDifference: props.actualUnitPrice
			.sub(props.work.unitPrice)
			.toNumber(),
		planUnitPriceDifference: props.actualUnitPrice
			.sub(props.work.unitPrice)
			.toNumber(),
		dependencies: props.dependentWorks.map((e) => e.dependsOnWorkId),
		subcontractors: props.subcontractors.map((e) => e.subcontractor),
		mediaFiles: props.mediaFiles.map(mapProjectMedia),
		issues: props.issues.map(mapProjectIssue),
	};
}

export const ProjectWorkOptionEntity = Type.Composite([
	OptionsItemDto,
	Type.Object({
		data: ProjectWorkEntity,
	}),
]);

export const CreateProjectWorkDto = Type.Intersect([
	Type.Pick(ProjectWorkEntity, ['workId', 'unitMeasureId'] as const),
	Type.Partial(
		Type.Composite([
			Type.Pick(ProjectWorkEntity, [
				'comment',
				'order',
				'startedAt',
				'completedAt',
				'isOverhead',
				'isCanceled',
			] as const),
			Type.Object({
				subcontractorIds: Type.Array(idType()),
				resources: Type.Array(CreateProjectResourceDto),
				volume: Type.Number(),
				unitPrice: Type.Number(),
				workPrice: Type.Partial(Type.Number()),
				materialPrice: Type.Partial(Type.Number()),
				otherExpenses: Type.Partial(Type.Number()),
			}),
		]),
	),
]);

export const DeleteProjectWorkRelationDto = Type.Object({
	dependencyId: idType(),
});

export const ReorderProjectWorkDto = Type.Object({
	workId: idType(),
	order: Type.Number(),
	stageId: idType(),
});

export const SwapProjectWorkDto = Type.Object({
	order1: Type.Number(),
	order2: Type.Number(),
});

export const UpdateProjectWorkDto = Type.Partial(
	Type.Composite([
		Type.Pick(CreateProjectWorkDto, [
			'comment',
			'volume',
			'unitPrice',
			'unitMeasureId',
			'subcontractorIds',
			'startedAt',
			'completedAt',
			'isCanceled',
			'workPrice',
			'materialPrice',
			'otherExpenses',
		] as const),
		Type.Pick(ProjectWorkEntity, [
			'factStartedAt',
			'factCompletedAt',
			'dependencies',
			'status',
			'actualPrice',
		] as const),
		Type.Object({
			resourcesCoefficient: Type.Number({
				description: 'Коэффициент, для перерасчета ресурсов',
			}),
			shouldUpdateDependencies: Type.Boolean(),
		}),
	]),
);
