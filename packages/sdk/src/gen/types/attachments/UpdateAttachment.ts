import type { AttachmentEntity } from '../AttachmentEntity';
import type { UpdateAttachmentDto } from '../UpdateAttachmentDto';

export type UpdateAttachmentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateAttachment200 = AttachmentEntity;
export type UpdateAttachmentMutationRequest = UpdateAttachmentDto;
export type UpdateAttachmentMutationResponse = AttachmentEntity;
export type UpdateAttachmentMutation = {
	Response: UpdateAttachmentMutationResponse;
	Request: UpdateAttachmentMutationRequest;
	PathParams: UpdateAttachmentPathParams;
};
