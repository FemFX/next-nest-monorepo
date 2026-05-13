import type { CommentEntity } from '../CommentEntity';
import type { CreateCommentDto } from '../CreateCommentDto';

export type CreateComment200 = CommentEntity;
export type CreateCommentMutationRequest = CreateCommentDto;
export type CreateCommentMutationResponse = CommentEntity;
export type CreateCommentMutation = {
	Response: CreateCommentMutationResponse;
	Request: CreateCommentMutationRequest;
};
