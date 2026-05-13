import { CommentableEntity, Prisma } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	AttachmentEntity,
	CreateBaseAttachmentDto,
	attachmentInclude,
	mapAttachment,
} from 'src/modules/v1/polymorphic/attachments/models';
import { UserEntity } from '../../v3/users/users.models';

const properties = {
	isPinned: t.Boolean({ description: 'Закреплен ли комментарий' }),
	text: t.Nullable(
		t.String({
			maxLength: 5000,
			description: 'Текст',
			examples: ['Взял в работу'],
		}),
	),
	attachments: t.Array(AttachmentEntity, { description: 'Вложения' }),
	parentId: t.Nullable(idType({ description: 'Id родительского комментария' })),
	user: t.Nullable(t.Reference<UserEntity>('UserEntity')),
	entityType: t.Reference<CommentableEntity>('CommentableEntity'),
	entityId: idType(),
};

export const commentInclude = {
	attachments: {
		include: attachmentInclude,
	},
	owner: true,
} satisfies Prisma.CommentInclude;

export type CommentEntityProps = Prisma.CommentGetPayload<{
	include: typeof commentInclude;
}>;

export const CommentEntity = t.Composite([
	BaseEntity,
	t.Object({
		isPinned: properties.isPinned,
		text: properties.text,
		attachments: properties.attachments,
		parentId: properties.parentId,
		user: properties.user,
		entityType: t.Nullable(properties.entityType),
		entityId: t.Nullable(properties.entityId),
	}),
]);

export const RecursiveCommentEntity = t.Recursive(
	(Self) => t.Composite([CommentEntity, t.Object({ comments: t.Array(Self) })]),
	{
		$id: '#/components/schemas/RecursiveCommentEntity',
	},
);

export function mapComment(
	props: CommentEntityProps,
): typeof CommentEntity.static {
	let entityType: CommentableEntity | null = null;
	let entityId: number | null = null;

	if (props.taskId) {
		entityType = CommentableEntity.Task;
		entityId = props.taskId;
	}
	if (props.projectId) {
		entityType = CommentableEntity.Project;
		entityId = props.projectId;
	}
	if (props.planPaymentId) {
		entityType = CommentableEntity.PlanPayment;
		entityId = props.planPaymentId;
	}
	if (props.contactId) {
		entityType = CommentableEntity.Contact;
		entityId = props.contactId;
	}
	if (props.architecturalProjectId) {
		entityType = CommentableEntity.ArchitecturalProject;
		entityId = props.architecturalProjectId;
	}

	return {
		...props,
		user: props.owner,
		entityId,
		entityType,
		attachments: props.attachments.map(mapAttachment),
	};
}

export type RecursiveComment = CommentEntityProps & {
	comments: RecursiveComment[];
};

export function mapRecursiveCommentEntity(
	props: RecursiveComment,
): typeof RecursiveCommentEntity.static {
	return {
		...mapComment(props),
		comments: props.comments.map((comment) =>
			mapRecursiveCommentEntity(comment),
		),
	};
}

export const CreateCommentDto = t.Object({
	entityType: properties.entityType,
	entityId: properties.entityId,
	isPinned: t.Optional(properties.isPinned),
	text: t.Optional(properties.text),
	attachments: t.Optional(t.Array(CreateBaseAttachmentDto)),
	parentId: t.Optional(properties.parentId),
});

export const UpdateCommentDto = t.Partial(
	t.Object({
		isPinned: properties.isPinned,
		text: properties.text,
	}),
);
