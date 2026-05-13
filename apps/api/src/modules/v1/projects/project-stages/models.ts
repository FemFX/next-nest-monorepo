import { Prisma } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { Type } from '@sinclair/typebox';
import dayjs from 'dayjs';
import { Nullable } from 'nestjs-typebox';
import { idType, t } from 'src/libs/typebox';
import { ProjectStageChecklistItemEntity } from 'src/modules/v2/(projects)/(project-stages)/project-stage-checklist-items/project-stage-checklist-items.models';
import { cashFlowInclude } from 'src/modules/v3/(finances)/cash-flows/cash-flows.models';
import {
	ProjectMediaEntity,
	mapProjectMedia,
	projectMediaInclude,
} from '../project-media-files/models';
import {
	CreateProjectWorkDto,
	ProjectWorkEntity,
	mapProjectWork,
	projectWorkInclude,
} from '../project-works/models';

export const projectStageInclude = {
	stage: { select: { title: true } },
	works: {
		include: projectWorkInclude,
		orderBy: [{ order: 'asc' }, { id: 'asc' }],
	},
	mediaFiles: { include: projectMediaInclude },
	checklistItems: true,
	cashFlows: {
		include: cashFlowInclude,
	},
} satisfies Prisma.ProjectStageInclude;

export type ProjectStageEntityProps = Prisma.ProjectStageGetPayload<{
	include: typeof projectStageInclude;
}>;

export const ProjectStageEntity = Type.Object({
	id: idType({
		description: 'Идентификатор этапа проекта',
	}),
	title: Type.String({
		description: 'Название этапа проекта',
	}),
	description: Nullable(
		Type.String({
			description: 'Описание этапа проекта',
			maxLength: 5000,
		}),
	),
	startedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Плановая дата начала этапа',
		}),
	),
	factStartedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Фактическая дата начала этапа',
		}),
	),
	completedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Плановая дата завершения этапа',
		}),
	),
	factCompletedAt: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Фактическая дата завершения этапа',
		}),
	),
	projectId: idType({
		description: 'Идентификатор проекта',
	}),
	stageId: idType({
		description: 'Идентификатор этапа в справочнике',
	}),
	amount: Type.Number({
		description: 'Плановая сумма',
	}),
	actualAmount: Type.Number({
		description: 'Фактическая сумма',
	}),
	orderedAmount: Type.Number({
		description: 'Заказанная сумма',
	}),
	works: Type.Array(ProjectWorkEntity, {
		description: 'Список работ в рамках этапа',
	}),
	checklistItems: Type.Array(ProjectStageChecklistItemEntity, {
		description: 'Список чек-листов этапа',
	}),
	mediaFiles: Type.Array(ProjectMediaEntity, {
		description: 'Медиа, связанные с работой',
	}),
	isOverhead: Type.Boolean({ default: false }),
	isCanceled: Type.Boolean({ default: false }),
});

export function mapProjectStage({
	cashFlows,
	...props
}: ProjectStageEntityProps): typeof ProjectStageEntity.static {
	const works = props.works.map(mapProjectWork);
	const startedAt =
		works.length > 0
			? dayjs(
					Math.min(
						...works
							.map((e) => e.startedAt.getTime())
							.filter((e) => e !== undefined),
					),
				).toDate()
			: null;
	const startDates =
		works.length > 0
			? works
					.map((e) => e.factStartedAt?.getTime())
					.filter((e) => e !== undefined)
			: undefined;
	const factStartedAt =
		startDates && startDates.length > 0
			? new Date(Math.min(...startDates))
			: null;
	const completedAt =
		works.length > 0
			? dayjs(
					Math.max(
						...works
							.map((e) => e.completedAt.getTime())
							.filter((e) => e !== undefined),
					),
				).toDate()
			: null;
	const completedDates =
		works.length > 0
			? works
					.map((e) => e.factCompletedAt?.getTime())
					.filter((e) => e !== undefined)
			: undefined;
	const factCompletedAt =
		completedDates && completedDates.length > 0
			? new Date(Math.max(...completedDates))
			: null;
	const amount = works
		.reduce(
			(a, b) =>
				a.add(b.planWorkPrice + b.planMaterialPrice + b.planOtherExpenses),
			new Decimal(0),
		)
		.toNumber();
	const orderedAmount = works
		.reduce((a, b) => a.add(b.orderedAmount), new Decimal(0))
		.toNumber();
	const actualAmount = cashFlows
		.reduce((sum, cf) => sum.add(cf.amount), new Prisma.Decimal(0))
		.toNumber();
	// const actualAmount = works
	// 	.reduce((a, b) => a.add(b.actualAmount), new Decimal(0))
	// 	.toNumber();

	return {
		...props,
		title: props.stage.title,
		works,
		startedAt,
		factStartedAt,
		completedAt,
		factCompletedAt,
		amount,
		orderedAmount,
		actualAmount,
		mediaFiles: props.mediaFiles.map(mapProjectMedia),
	};
}

export const CreateProjectStageDto = Type.Composite([
	Type.Pick(ProjectStageEntity, ['stageId'] as const),
	Type.Partial(
		Type.Composite([
			Type.Pick(ProjectStageEntity, [
				'description',
				'isOverhead',
				'isCanceled',
			] as const),
			Type.Object({
				works: Type.Array(CreateProjectWorkDto),
			}),
		]),
	),
]);

export const UpdateProjectStageDto = Type.Partial(
	Type.Pick(CreateProjectStageDto, ['description', 'isCanceled'] as const),
);

export const ReorderProjectStageDto = Type.Object({
	stageId: idType({ description: 'Id этапа' }),
	order: Type.Number({ description: 'Сортировка' }),
});

export const ReorderProjectStagesDto = Type.Object({
	data: Type.Array(ReorderProjectStageDto),
});
