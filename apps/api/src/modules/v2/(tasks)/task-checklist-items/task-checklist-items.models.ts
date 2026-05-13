import { Prisma } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';

export const taskChecklistItemProperties = {
	title: t.String({
		description: 'Название пункта контрольного списка',
		minLength: 1,
		maxLength: 255,
		examples: ['Пункт 1', 'Пункт 2'],
	}),
	isChecked: t.Boolean({
		description: 'Статус выполнения пункта',
	}),
	checklistId: idType({
		title: 'Идентификатор контрольного списка',
		description:
			'Идентификатор контрольного списка, к которому принадлежит пункт',
	}),
	taskId: idType({
		title: 'Идентификатор задачи',
		description: 'Идентификатор задачи, к которой привязан контрольный список',
	}),
};

export const taskChecklistItemInclude = {
	checklist: {
		select: {
			taskId: true,
		},
	},
} satisfies Prisma.TaskChecklistItemInclude;

export type TaskChecklistItemEntityProps = Prisma.TaskChecklistItemGetPayload<{
	include: typeof taskChecklistItemInclude;
}>;

export const TaskChecklistItemEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: taskChecklistItemProperties.title,
		isChecked: taskChecklistItemProperties.isChecked,
		checklistId: taskChecklistItemProperties.checklistId,
		taskId: taskChecklistItemProperties.taskId,
	}),
]);

export function mapTaskChecklistItemEntity(
	props: TaskChecklistItemEntityProps,
): typeof TaskChecklistItemEntity.static {
	return {
		...props,
		taskId: props.checklist.taskId,
	};
}

export const CreateTaskChecklistItemDto = t.Composite([
	t.Object({
		title: taskChecklistItemProperties.title,
		isChecked: t.Optional(taskChecklistItemProperties.isChecked),
	}),
]);

export const UpdateTaskChecklistItemDto = t.Partial(
	t.Object({
		title: taskChecklistItemProperties.title,
		isChecked: taskChecklistItemProperties.isChecked,
	}),
);
