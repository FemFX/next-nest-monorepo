import { ProjectWorkStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import dayjs from 'dayjs';
import { Nullable } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';

export const GanttTaskEntity = Type.Object({
	id: Type.String({
		description: 'Уникальный идентификатор задачи в формате "type-id"',
	}),
	title: Type.String({ description: 'Название задачи' }),
	startDate: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Дата начала выполнения задачи',
		}),
	),
	endDate: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Дата завершения выполнения задачи',
		}),
	),
	planStartDate: t.Date({
		format: 'date-time',
		description: 'Плановая дата начала задачи',
	}),
	planEndDate: t.Date({
		format: 'date-time',
		description: 'Плановая дата завершения задачи',
	}),
	order: Type.Number({ description: 'Порядок задачи' }),
	open: Type.Optional(Type.Boolean({ description: 'Открыта ли задача' })),
	readonly: Type.Optional(
		Type.Boolean({
			description: 'Задача только для чтения',
		}),
	),
	parent: Type.Optional(
		Type.String({
			description: 'Идентификатор родительского этапа в формате "stage-id"',
		}),
	),
	status: Type.Optional(
		t.Reference<ProjectWorkStatus>('ProjectWorkStatus', {
			description: 'Статус задачи',
		}),
	),
	isOverhead: Type.Boolean(),
});

export function mapGanttTask(
	props: {
		id: number;
		order: number;
		title: string;
		planStartedAt: Date;
		planCompletedAt: Date;
		startedAt: Date | null;
		completedAt: Date | null;
		isOverhead: boolean;
	} & (
		| {
				type: 'stage';
		  }
		| {
				type: 'work';
				parentId: number;
				status: ProjectWorkStatus;
		  }
	),
): typeof GanttTaskEntity.static {
	return {
		id: `${props.type}-${props.id}`,
		title: props.title,
		order: props.order,
		parent: props.type === 'work' ? `stage-${props.parentId}` : undefined,
		status: props.type === 'work' ? props.status : undefined,
		open: props.type === 'stage' ? true : undefined,
		readonly: props.type === 'stage' ? true : undefined,
		startDate: props.startedAt
			? dayjs(props.startedAt).startOf('day').toDate()
			: null,
		endDate: props.completedAt
			? dayjs(props.completedAt).startOf('day').toDate()
			: null,
		planStartDate: dayjs(props.planStartedAt).startOf('day').toDate(),
		planEndDate: dayjs(props.planCompletedAt).startOf('day').toDate(),
		isOverhead: props.isOverhead,
	};
}
