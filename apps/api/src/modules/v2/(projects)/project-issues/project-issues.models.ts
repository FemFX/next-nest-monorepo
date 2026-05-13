import { Prisma, ProjectIssueType } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	AttachmentEntity,
	CreateBaseAttachmentDto,
	attachmentInclude,
	mapAttachment,
} from 'src/modules/v1/polymorphic/attachments/models';

const properties = {
	type: t.Reference<ProjectIssueType>('ProjectIssueType'),
	title: t.String({ description: 'Название', minLength: 1, maxLength: 255 }),
	description: t.Nullable(t.String({ maxLength: 5000 })),
	resolvedAt: t.Nullable(t.Date()),
	revealedAt: t.Nullable(t.Date()),
	dueDate: t.Date(),
	attachments: t.Array(AttachmentEntity),
	projectWorkId: idType(),
	projectWorkTitle: t.String(),
};

export const projectIssueInclude = {
	attachments: { include: attachmentInclude },
	projectWork: { select: { work: { select: { title: true } } } },
} satisfies Prisma.ProjectIssueInclude;

export type ProjectIssueEntityProps = Prisma.ProjectIssueGetPayload<{
	include: typeof projectIssueInclude;
}>;

export const ProjectIssueEntity = t.Composite([
	BaseEntity,
	t.Object({
		type: properties.type,
		title: properties.title,
		description: properties.description,
		resolvedAt: properties.resolvedAt,
		revealedAt: properties.revealedAt,
		dueDate: properties.dueDate,
		attachments: properties.attachments,
		projectWorkId: properties.projectWorkId,
		projectWorkTitle: properties.projectWorkTitle,
	}),
]);

export function mapProjectIssue({
	projectWork,
	attachments,
	...props
}: ProjectIssueEntityProps): typeof ProjectIssueEntity.static {
	return {
		...props,
		attachments: attachments.map(mapAttachment),
		projectWorkTitle: projectWork.work.title,
	};
}

export const CreateProjectIssueDto = t.Object({
	type: properties.type,
	title: properties.title,
	description: t.Optional(properties.description),
	resolvedAt: t.Optional(properties.resolvedAt),
	revealedAt: t.Optional(properties.revealedAt),
	dueDate: properties.dueDate,
	attachments: t.Optional(t.Array(CreateBaseAttachmentDto)),
});

export const UpdateProjectIssueDto = t.Partial(
	t.Object({
		type: properties.type,
		title: properties.title,
		description: properties.description,
		resolvedAt: properties.resolvedAt,
		revealedAt: properties.revealedAt,
		dueDate: properties.dueDate,
		projectWorkId: properties.projectWorkId,
	}),
);
