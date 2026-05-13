import { Prisma, TaskableEntity } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const taskOnEntityInclude = {
	architecturalProject: { select: { id: true, title: true } },
	contact: {
		select: { id: true, name: true, surname: true, patronymic: true },
	},
	project: { select: { id: true, title: true } },
	projectIssue: { select: { id: true, title: true } },
	projectReport: { select: { id: true, title: true } },
} satisfies Prisma.TaskOnEntityInclude;

export type TaskOnEntityProps = Prisma.TaskOnEntityGetPayload<{
	include: typeof taskOnEntityInclude;
}>;

export const TaskOnEntity = Type.Object({
	taskId: Type.Number({
		description: 'Идентификатор связи задачи и сущности',
	}),
	entityType: t.Reference<TaskableEntity>('TaskableEntity', {
		description: 'Тип связанной сущности',
	}),
	entityId: Type.Number({
		description: 'Идентификатор связанной сущности',
	}),
	entityTitle: Type.String({
		description: 'Заголовок связанной сущности',
	}),
	order: Type.Number({
		description: 'Порядковый номер связи',
	}),
});

export function mapTaskOnEntity(props: TaskOnEntityProps) {
	const {
		order,
		taskId,
		project,
		contact,
		architecturalProject,
		projectReport,
		projectIssue,
	} = props;

	let entityType: TaskableEntity;
	let entityId: number;
	let entityTitle: string;

	if (project) {
		entityType = TaskableEntity.Project;
		entityId = project.id;
		entityTitle = project.title;
	} else if (contact) {
		entityType = TaskableEntity.Contact;
		entityId = contact.id;
		const { name = '', surname = '', patronymic = '' } = contact;
		entityTitle = [name, surname, patronymic].filter(Boolean).join(' ');
	} else if (architecturalProject) {
		entityType = TaskableEntity.ArchitecturalProject;
		entityId = architecturalProject.id;
		entityTitle = architecturalProject.title;
	} else if (projectReport) {
		entityType = TaskableEntity.ProjectReport;
		entityId = projectReport.id;
		entityTitle = projectReport.title;
	} else if (projectIssue) {
		entityType = TaskableEntity.ProjectIssue;
		entityId = projectIssue.id;
		entityTitle = projectIssue.title;
	} else {
		throw new Error('No valid entity found');
	}

	return {
		entityType,
		entityId,
		entityTitle,
		order,
		taskId,
	};
}

export const AssignTaskDto = Type.Object({
	entityType: t.Reference<TaskableEntity>('TaskableEntity'),
	entityId: idType(),
});

export const AssignTasksDto = Type.Object({
	entityType: t.Reference<TaskableEntity>('TaskableEntity'),
	entityId: idType(),
	ids: Type.Array(
		idType({
			title: 'Идентификатор задачи',
			description: 'Идентификатор задачи',
		}),
		{
			description: 'Идентификаторы задач',
		},
	),
});
