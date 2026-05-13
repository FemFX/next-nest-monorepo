import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { BaseEntity, idType } from 'src/libs/typebox';
import {
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';

export const projectDocumentationFileInclude = {
	file: { include: fileInclude },
} satisfies Prisma.ProjectArchitecturalDocumentationFileInclude;

export type ProjectDocumentationFileEntityProps =
	Prisma.ProjectArchitecturalDocumentationFileGetPayload<{
		include: typeof projectDocumentationFileInclude;
	}>;

export const ProjectDocumentationFileEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		title: Type.String(),
		needBeforeStart: Type.Boolean(),
		projectId: idType(),
		file: Type.Optional(FileEntity),
		fileId: Type.Optional(idType()),
	}),
]);

export function mapProjectDocumentationFile(
	props: ProjectDocumentationFileEntityProps,
): typeof ProjectDocumentationFileEntity.static {
	return {
		...props,
		file: props.file ? mapFile(props.file) : undefined,
		fileId: props.fileId ?? undefined,
	};
}

export const CreateProjectDocumentationFileDto = Type.Composite([
	Type.Pick(ProjectDocumentationFileEntity, ['title', 'fileId'] as const),
	Type.Partial(
		Type.Pick(ProjectDocumentationFileEntity, ['needBeforeStart'] as const),
	),
]);

export const UpdateProjectDocumentationFileDto = Type.Partial(
	CreateProjectDocumentationFileDto,
);
