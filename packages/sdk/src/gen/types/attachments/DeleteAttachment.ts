import type { AttachmentEntity } from '../AttachmentEntity';

export type DeleteAttachmentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteAttachment200 = AttachmentEntity;
export type DeleteAttachmentMutationResponse = AttachmentEntity;
export type DeleteAttachmentMutation = {
	Response: DeleteAttachmentMutationResponse;
	PathParams: DeleteAttachmentPathParams;
};
