import type { CommentEntity } from '../CommentEntity';
import type { UpdateCommentDto } from '../UpdateCommentDto';

export type UpdateCommentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateComment200 = CommentEntity;
export type UpdateCommentMutationRequest = UpdateCommentDto;
export type UpdateCommentMutationResponse = CommentEntity;
export type UpdateCommentMutation = {
	Response: UpdateCommentMutationResponse;
	Request: UpdateCommentMutationRequest;
	PathParams: UpdateCommentPathParams;
};
