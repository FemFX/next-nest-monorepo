import type { RecursiveCommentEntity } from '../RecursiveCommentEntity';

export type GetCommentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetComment200 = RecursiveCommentEntity;
export type GetCommentQueryResponse = RecursiveCommentEntity;
export type GetCommentQuery = {
	Response: GetCommentQueryResponse;
	PathParams: GetCommentPathParams;
};
