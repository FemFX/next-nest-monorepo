import type { AttachmentEntity } from '../AttachmentEntity';

export type GetAttachmentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetAttachment200 = AttachmentEntity;
export type GetAttachmentQueryResponse = AttachmentEntity;
export type GetAttachmentQuery = {
	Response: GetAttachmentQueryResponse;
	PathParams: GetAttachmentPathParams;
};
