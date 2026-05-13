import type { CommentEntity } from '../CommentEntity';

export type DeleteCommentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteComment200 = CommentEntity;
export type DeleteCommentMutationResponse = CommentEntity;
export type DeleteCommentMutation = {
	Response: DeleteCommentMutationResponse;
	PathParams: DeleteCommentPathParams;
};
