import { Prisma } from '@prisma/client';
import { idType, t } from 'src/libs/typebox';
import { UserEntity } from 'src/modules/v3/users/users.models';

const properties = {
	projectId: idType({
		title: 'Идентификатор проекта',
		description: 'Идентификатор проекта',
	}),
	user: t.Reference<UserEntity>('UserEntity'),
	userId: idType(),
	assignedAt: t.Date({
		format: 'date-time',
		description: 'Дата присоединения',
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления',
	}),
};

export const projectMemberInclude = {
	user: true,
} satisfies Prisma.ProjectMemberInclude;

export type ProjectMemberEntityProps = Prisma.ProjectMemberGetPayload<{
	include: typeof projectMemberInclude;
}>;

export const ProjectMemberEntity = t.Object({
	projectId: properties.projectId,
	user: properties.user,
	userId: properties.userId,
	assignedAt: properties.assignedAt,
	updatedAt: properties.updatedAt,
});

export const CreateProjectMemberDto = t.Object({
	userId: properties.userId,
});
