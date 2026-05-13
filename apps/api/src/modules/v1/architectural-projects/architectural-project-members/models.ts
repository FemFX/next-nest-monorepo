import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const architecturalProjectMemberInclude =
	{} satisfies Prisma.ArchitecturalProjectMemberInclude;

export type ArchitecturalProjectMemberEntityProps =
	Prisma.ArchitecturalProjectMemberGetPayload<{
		include: typeof architecturalProjectMemberInclude;
	}>;

export const ArchitecturalProjectMemberEntity = Type.Object({
	architecturalProjectId: idType({
		title: 'Идентификатор проекта',
		description: 'Идентификатор проекта',
	}),
	userId: idType({
		title: 'Идентификатор пользователя',
		description: 'Идентификатор пользователя',
	}),
	assignedAt: t.Date({
		format: 'date-time',
		description: 'Дата присоединения',
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления',
	}),
});

export const CreateArchitecturalProjectMemberDto = Type.Object({
	userId: Type.Number(),
});

export const UpdateArchitecturalProjectMemberDto = Type.Partial(
	Type.Pick(CreateArchitecturalProjectMemberDto, ['userId'] as const),
);
