import {
	Priority,
	Prisma,
	TaskMemberRole,
	TaskStatus,
	TaskableEntity,
} from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, CreateSortableDto, idType, t } from 'src/libs/typebox';
import {
	CreateTaskChecklistDto,
	TaskChecklistEntity,
	taskChecklistInclude,
} from 'src/modules/v2/(tasks)/task-checklists/task-checklists.models';
import {
	TaskLabelEntity,
	mapTaskLabel,
} from 'src/modules/v2/(tasks)/task-labels/task-labels.models';
import { UserEntity } from 'src/modules/v3/users/users.models';
import { CreateBaseAttachmentDto } from '../../polymorphic/attachments/models';
import { TaskMemberEntity, taskMemberInclude } from '../task-members/models';

export const taskInclude = {
	cover: { select: { id: true, hasThumbnail: true } },
	members: {
		include: taskMemberInclude,
	},
	// projectReport: {
	// 	select: {
	// 		id: true,
	// 		needMaterials: true,
	// 		project: { select: { title: true } },
	// 	},
	// },
	labels: { select: { label: true } },
	attachments: {
		take: 1,
		orderBy: { id: 'desc' },
		select: {
			id: true,
			title: true,
			object: { select: { id: true, hasThumbnail: true } },
		},
	},
	checklists: {
		include: taskChecklistInclude,
	},
	lifeCycleStatusEvents: {
		select: {
			status: true,
			date: true,
			rejectReason: true,
		},
	},
	owner: true,
	// entities: {
	// 	select: {
	// 		contactId: true,
	// 		projectId: true,
	// 		architecturalProjectId: true,
	// 	},
	// },
	_count: { select: { comments: true, attachments: true } },
} satisfies Prisma.TaskInclude;

export type TaskEntityProps = Prisma.TaskGetPayload<{
	include: typeof taskInclude;
}>;

export const TaskEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		order: Type.Number({ description: 'Сортировка' }),
		coverId: Nullable(Type.String()),
		status: t.Reference<TaskStatus>('TaskStatus', { description: 'Статус' }),
		priority: t.Reference<Priority>('Priority', { description: 'Приоритет' }),
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
		}),
		description: Nullable(Type.String({ maxLength: 5000 })),
		parentId: Nullable(idType()),
		assignee: Type.Optional(TaskMemberEntity),
		creator: Type.Optional(TaskMemberEntity),
		coAssignees: Type.Array(TaskMemberEntity, { description: 'Участники' }),
		observers: Type.Array(TaskMemberEntity, { description: 'Участники' }),
		checklists: Type.Array(TaskChecklistEntity),
		labels: Type.Array(TaskLabelEntity),
		totalToDoPoints: Type.Number({ description: 'Общее количество пунктов' }),
		doneToDoPoints: Type.Number({ description: 'Общее количество пунктов' }),
		commentsCount: Type.Number({ description: 'Количество комментариев' }),
		attachmentsCount: Type.Number({ description: 'Количество вложений' }),
		dueDate: Nullable(t.Date({ description: 'Дедлайн' })),
		startedAt: Type.Optional(
			t.Date({
				description: 'Дата первого перехода задачи из Open в InProgress',
			}),
		),
		doneAt: Type.Optional(
			t.Date({
				description: 'Дата первого перехода задачи из InProgress в Done',
			}),
		),
		reviewedAt: Type.Optional(t.Date({})),
		rejectedAt: Type.Optional(
			t.Date({
				description:
					'Дата каждого перехода задачи на более ранний статус (откат)',
			}),
		),
		completedAt: Type.Optional(
			t.Date({
				description: 'Дата первого перехода задачи в статус Completed',
			}),
		),
		rejectReason: Type.Optional(
			Type.String({
				description:
					'Последняя причина отклонения из событий, где произошел откат статуса',
			}),
		),
		rejectCount: Type.Number({
			description: 'Общее количество откатов на более ранние статусы',
		}),
		ownerId: Nullable(idType()),
		owner: Nullable(t.Reference<UserEntity>('UserEntity')),
		// projectReportId: Type.Optional(
		// 	idType({ description: 'Id отчета по проекту' }),
		// ),
		// projectTitle: Type.Optional(Type.String()),
		// needMaterials: Type.Optional(
		// 	Type.Boolean({ description: 'Нужен материал?' }),
		// ),
		isArchived: Type.Boolean({
			description: 'Указывает, заархивирована ли задача',
		}),
	}),
]);

export function mapTask({
	cover,
	...props
}: TaskEntityProps): typeof TaskEntity.static {
	const assignee = props.members.find(
		(u) => u.role === TaskMemberRole.Assignee,
	);
	const creator = props.members.find((u) => u.role === TaskMemberRole.Creator);
	const labels = props.labels.map((e) => mapTaskLabel(e.label));
	// if (props.projectReport?.needMaterials) {
	// 	labels.push({
	// 		id: 1_000_000_001,
	// 		color: '#ff04004d',
	// 		title: 'Нужен материал',
	// 		isSystem: true,
	// 	});
	// }
	// if (props.projectReport) {
	// 	labels.push({
	// 		id: 1_000_000_002,
	// 		color: '#5282ff4d',
	// 		title: 'Отчет по проекту',
	// 		isSystem: true,
	// 	});
	// }

	const todoPoints = props.checklists.flatMap((e) => e.items);
	const statusEvents = props.lifeCycleStatusEvents.sort(
		(a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
	);

	let startedAt: Date | undefined = undefined;
	let doneAt: Date | undefined = undefined;
	let reviewedAt: Date | undefined = undefined;
	let rejectedAt: Date | undefined = undefined;
	let completedAt: Date | undefined = undefined;
	let rejectReason: string | undefined = undefined;
	let rejectCount = 0;

	const statusOrder = {
		Open: 1,
		InProgress: 2,
		Done: 3,
		Completed: 4,
	};

	for (let i = 1; i < statusEvents.length; i++) {
		const prevEvent = statusEvents[i - 1];
		const currEvent = statusEvents[i];

		const prevOrder = statusOrder[prevEvent.status];
		const currOrder = statusOrder[currEvent.status];

		// startedAt: первый переход из Open в InProgress
		if (
			!startedAt &&
			prevEvent.status === 'Open' &&
			currEvent.status === 'InProgress'
		) {
			startedAt = currEvent.date;
		}

		// doneAt: первый переход из InProgress в Done
		if (
			!doneAt &&
			prevEvent.status === 'InProgress' &&
			currEvent.status === 'Done'
		) {
			doneAt = currEvent.date;
		}

		// reviewedAt: первый переход из Done в любой другой статус (назад или вперед)
		if (
			!reviewedAt &&
			prevEvent.status === 'Done' &&
			currEvent.status !== 'Done'
		) {
			reviewedAt = currEvent.date;
		}

		// rejectedAt и rejectReason: при понижении статуса (откате)
		if (currOrder < prevOrder) {
			rejectedAt = currEvent.date;
			if (currEvent.rejectReason) {
				rejectReason = currEvent.rejectReason;
			}
			rejectCount += 1;
		}

		// completedAt: первый переход в Completed
		if (!completedAt && currEvent.status === 'Completed') {
			completedAt = currEvent.date;
		}
	}

	return {
		...props,
		coverId: cover?.hasThumbnail
			? `thumbnails/${cover.id}`
			: props.attachments.length > 0
				? props.attachments[0].object.hasThumbnail
					? `thumbnails/${props.attachments[0].object.id}`
					: undefined
				: undefined,
		assignee,
		creator,
		coAssignees: props.members.filter(
			(u) => u.role === TaskMemberRole.CoAssignee,
		),
		observers: props.members.filter((u) => u.role === TaskMemberRole.Observer),
		labels,
		totalToDoPoints: todoPoints.length,
		doneToDoPoints: todoPoints.filter((e) => e.isChecked).length,
		commentsCount: props._count.comments,
		attachmentsCount: props._count.attachments,
		// projectReportId: props.projectReport?.id,
		// needMaterials: props.projectReport?.needMaterials,
		// projectTitle: props.projectReport?.project.title,
		startedAt,
		doneAt,
		reviewedAt,
		rejectedAt,
		completedAt,
		// rejectReason,
		rejectReason: props.rejectReason ?? undefined,
		rejectCount,
	};
}

export const CreateTaskRelationDto = Type.Composite([
	Type.Object({
		entityType: t.Reference<TaskableEntity>('TaskableEntity'),
		entityId: idType(),
	}),
	CreateSortableDto,
]);

export const CreateTaskDto = Type.Composite([
	Type.Partial(
		Type.Pick(TaskEntity, [
			'coverId',
			'parentId',
			'status',
			'priority',
			'description',
		] as const),
	),
	Type.Pick(TaskEntity, ['title'] as const),
	Type.Partial(
		Type.Object({
			assigneeId: idType(),
			coAssigneeIds: Type.Array(idType()),
			observerIds: Type.Array(idType()),
			dueDate: Nullable(t.Date()),
			entities: Type.Array(CreateTaskRelationDto),
			attachments: Type.Array(CreateBaseAttachmentDto),
			checklists: Type.Array(CreateTaskChecklistDto),
		}),
	),
	CreateSortableDto,
]);

export const UpdateTaskDto = Type.Composite([
	Type.Partial(
		Type.Pick(TaskEntity, [
			'title',
			'coverId',
			'parentId',
			'status',
			'priority',
			'description',
			'rejectReason',
		] as const),
	),
	Type.Partial(
		Type.Object({
			dueDate: Nullable(t.Date()),
			isArchived: Type.Optional(Type.Boolean()),
		}),
	),
]);

export const DelegateTaskDto = Type.Object({
	userId: idType({ description: 'Id пользователя' }),
});

export const DeleteManyTasksDto = Type.Object({
	ids: Type.Array(idType({ description: 'Id задач' })),
});

export const RejectTaskDto = Type.Object({
	rejectReason: Type.String(),
});

export const ReorderTaskDto = Type.Object({
	taskId: idType({ description: 'Id задачи' }),
	order: Type.Number({ description: 'Сортировка' }),
	status: t.Reference<TaskStatus>('TaskStatus', {
		description: 'Статус',
	}),
});

export const ReorderTasksDto = Type.Object({
	data: Type.Array(ReorderTaskDto),
	entityId: Type.Optional(idType()),
	entityType: Type.Optional(t.Reference<TaskableEntity>('TaskableEntity')),
});

export const UpdateManyTasksDto = Type.Object({
	ids: Type.Array(idType()),
	data: UpdateTaskDto,
});
