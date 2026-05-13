import type { AttachmentableEntity } from '../AttachmentableEntity';
import type { GetAttachmentsResponse } from '../GetAttachmentsResponse';

export type GetAttachmentsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: AttachmentableEntity;
};
export type GetAttachments200 = GetAttachmentsResponse;
export type GetAttachmentsQueryResponse = GetAttachmentsResponse;
export type GetAttachmentsQuery = {
	Response: GetAttachmentsQueryResponse;
	QueryParams: GetAttachmentsQueryParams;
};
