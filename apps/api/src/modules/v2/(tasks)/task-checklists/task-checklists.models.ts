import { Prisma } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	CreateTaskChecklistItemDto,
	taskChecklistItemProperties,
} from '../task-checklist-items/task-checklist-items.models';

const properties = {
	title: t.String({
		description: 'Название контрольного списка',
		minLength: 1,
		maxLength: 255,
		examples: ['Контрольный список для задачи'],
	}),
	items: t.Array(
		t.Composite([
			BaseEntity,
			t.Object({
				title: taskChecklistItemProperties.title,
				isChecked: taskChecklistItemProperties.isChecked,
				checklistId: taskChecklistItemProperties.checklistId,
			}),
		]),
		{ description: 'Список пунктов контрольного списка' },
	),
	taskId: idType({
		title: 'Идентификатор задачи',
		description: 'Идентификатор задачи, к которой привязан контрольный список',
	}),
};

export const taskChecklistInclude = {
	items: true,
} satisfies Prisma.TaskChecklistInclude;

export const TaskChecklistEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		items: properties.items,
		taskId: properties.taskId,
	}),
]);

export const CreateTaskChecklistDto = t.Composite([
	t.Object({
		title: properties.title,
	}),
	t.Object({
		items: t.Optional(
			t.Array(CreateTaskChecklistItemDto, {
				description: 'Список пунктов контрольного списка',
				minItems: 1,
			}),
		),
	}),
]);

export const UpdateTaskChecklistDto = t.Partial(
	t.Object({
		title: properties.title,
	}),
);
