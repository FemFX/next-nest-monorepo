import type { CreateTaskDto } from '../CreateTaskDto';
import type { TaskEntity } from '../TaskEntity';

export type CreateTaskFromCommentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	commentId: number;
};
export type CreateTaskFromComment200 = TaskEntity;
export type CreateTaskFromCommentMutationRequest = CreateTaskDto;
export type CreateTaskFromCommentMutationResponse = TaskEntity;
export type CreateTaskFromCommentMutation = {
	Response: CreateTaskFromCommentMutationResponse;
	Request: CreateTaskFromCommentMutationRequest;
	PathParams: CreateTaskFromCommentPathParams;
};
