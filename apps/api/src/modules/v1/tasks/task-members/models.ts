import { Prisma, TaskMemberRole } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';
// import { UserEntity } from '../../../v3/users/users.models';

export const taskMemberInclude = {
	user: true,
} satisfies Prisma.TaskMemberInclude;

export type TaskMemberEntityProps = Prisma.TaskMemberGetPayload<{
	include: typeof taskMemberInclude;
}>;

export const TaskMemberEntity = Type.Object({
	role: t.Reference<TaskMemberRole>('TaskMemberRole', {
		description: 'Роль в задаче',
		examples: Object.values(TaskMemberRole),
	}),
	taskId: idType({
		title: 'Уникальный идентификатор задачи',
		description: 'Уникальный идентификатор задачи',
	}),
	userId: idType({
		title: 'Уникальный идентификатор пользователя',
		description: 'Уникальный идентификатор пользователя',
	}),
	// user: t.Reference<UserEntity>('UserEntity'),
	assignedAt: t.Date({
		format: 'date-time',
		description: 'Дата присоединения',
		examples: ['2023-10-01T12:00:00Z'],
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления',
		examples: ['2023-10-01T12:00:00Z'],
	}),
});

export const CreateTaskMemberDto = Type.Composite([
	Type.Pick(TaskMemberEntity, ['role'] as const),
	Type.Object({
		userId: idType({
			description: 'Уникальный идентификатор пользователя',
		}),
	}),
]);

export const UpdateTaskMemberDto = Type.Partial(
	Type.Pick(CreateTaskMemberDto, ['role'] as const),
);

export const UpdateTaskMembersDto = Type.Composite([
	Type.Object({
		data: Type.Partial(Type.Pick(CreateTaskMemberDto, ['role'] as const)),
	}),
	Type.Object({
		userId: idType({
			description: 'Уникальный идентификатор пользователя',
		}),
		taskIds: Type.Array(idType(), {
			description: 'Массив уникальных идентификаторов задач',
			uniqueItems: true,
			minItems: 1,
		}),
	}),
]);
