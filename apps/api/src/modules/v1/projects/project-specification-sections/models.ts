import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { BaseEntity, idType } from 'src/libs/typebox';

export const projectSpecificationSectionInclude =
	{} satisfies Prisma.ProjectSpecificationSectionInclude;

export type ProjectSpecificationSectionEntityProps =
	Prisma.ProjectSpecificationSectionGetPayload<{
		include: typeof projectSpecificationSectionInclude;
	}>;
export const ProjectSpecificationSectionEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		order: Type.Number({
			description: 'Порядок сортировки',
			minimum: 0,
		}),
		projectId: idType({ description: 'Связь с проектом' }),
		value: Type.String({
			description: 'Значение строки',
		}),
		// projectAgreementChanges
	}),
]);

export function mapProjectSpecificationSection(
	props: ProjectSpecificationSectionEntityProps,
): typeof ProjectSpecificationSectionEntity.static {
	return props;
}

export const CreateProjectSpecificationSectionDto = Type.Composite([
	Type.Pick(ProjectSpecificationSectionEntity, ['value'] as const),
]);
export const CreateProjectSpecificationSectionsDto = Type.Object({
	count: Type.Number({ minimum: 0 }),
});
export const HandleProjectSpecificationSectionsDto = Type.Object({
	dataToCreate: Type.Array(
		Type.Object({
			value: Type.String(),
		}),
	),
	dataToUpdate: Type.Array(
		Type.Object({
			id: idType(),
			value: Type.String(),
		}),
	),
	dataToDelete: Type.Array(
		Type.Object({
			id: idType(),
			value: Type.Optional(Type.String()),
		}),
	),
});
export const ReorderProjectSpecificationSectionDto = Type.Object({
	sectionId: idType({ description: 'Id' }),
	order: Type.Number({ description: 'Сортировка' }),
});
export const UpdateProjectSpecificationSectionDto = Type.Partial(
	Type.Pick(CreateProjectSpecificationSectionDto, ['value'] as const),
);
