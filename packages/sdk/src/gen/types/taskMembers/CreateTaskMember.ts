import type { CreateTaskMemberDto } from '../CreateTaskMemberDto';
import type { TaskMemberEntity } from '../TaskMemberEntity';

export type CreateTaskMemberPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type CreateTaskMember200 = TaskMemberEntity;
export type CreateTaskMemberMutationRequest = CreateTaskMemberDto;
export type CreateTaskMemberMutationResponse = TaskMemberEntity;
export type CreateTaskMemberMutation = {
	Response: CreateTaskMemberMutationResponse;
	Request: CreateTaskMemberMutationRequest;
	PathParams: CreateTaskMemberPathParams;
};
