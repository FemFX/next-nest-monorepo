import { AttachmentableEntity, Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import { StorageObjectEntity } from 'src/modules/v2/(storage)/storage-objects/storage-objects.models';

export const attachmentInclude = {
	object: true,
} satisfies Prisma.AttachmentInclude;

export type AttachmentEntityProps = Prisma.AttachmentGetPayload<{
	include: typeof attachmentInclude;
}>;

export const AttachmentEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		order: Type.Number({ description: 'Сортировка' }),
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
			examples: ['Фото.jpg'],
		}),
		object: StorageObjectEntity,
		ownerId: Nullable(
			idType({ description: 'Id пользователя, которому принадлежит файл' }),
		),
		entityType: Type.Optional(
			t.Reference<AttachmentableEntity>('AttachmentableEntity'),
		),
		entityId: Type.Optional(idType()),
	}),
]);

export function mapAttachment({
	...props
}: AttachmentEntityProps): typeof AttachmentEntity.static {
	let entityType: AttachmentableEntity | undefined;
	let entityId: number | undefined;
	if (props.taskId) {
		entityType = AttachmentableEntity.Task;
		entityId = props.taskId;
	} else if (props.commentId) {
		entityType = AttachmentableEntity.Comment;
		entityId = props.commentId;
	} else if (props.planPaymentId) {
		entityType = AttachmentableEntity.PlanPayment;
		entityId = props.planPaymentId;
	} else if (props.contactId) {
		entityType = AttachmentableEntity.Contact;
		entityId = props.contactId;
	} else if (props.transactionId) {
		entityType = AttachmentableEntity.Transaction;
		entityId = props.transactionId;
	}
	return {
		...props,
		entityId,
		entityType,
	};
}

export const CreateAttachmentDto = Type.Composite([
	Type.Pick(AttachmentEntity, ['title'] as const),
	Type.Object({
		entityType: t.Reference<AttachmentableEntity>('AttachmentableEntity'),
		entityId: idType(),
		objectId: Type.String({
			description: 'Id объекта в хранилище',
		}),
	}),
]);

export const CreateBaseAttachmentDto = Type.Composite([
	Type.Pick(AttachmentEntity, ['title'] as const),
	Type.Object({
		objectId: Type.String({
			description: 'Id объекта в хранилище',
		}),
	}),
]);

export const CreateManyAttachmentDto = Type.Object({
	entityType: t.Reference<AttachmentableEntity>('AttachmentableEntity'),
	entityId: idType(),
	data: Type.Array(CreateAttachmentDto, { description: 'Массив вложений' }),
});

export const UpdateAttachmentDto = Type.Partial(
	Type.Pick(CreateAttachmentDto, ['title', 'order'] as const),
);
