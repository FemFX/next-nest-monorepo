import type { CommentableEntity } from '../CommentableEntity';
import type { GetCommentsResponse } from '../GetCommentsResponse';

export type GetCommentsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: CommentableEntity;
};
export type GetComments200 = GetCommentsResponse;
export type GetCommentsQueryResponse = GetCommentsResponse;
export type GetCommentsQuery = {
	Response: GetCommentsQueryResponse;
	QueryParams: GetCommentsQueryParams;
};
