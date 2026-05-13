import type { TaskMemberEntity } from '../TaskMemberEntity';
import type { UpdateTaskMemberDto } from '../UpdateTaskMemberDto';

export type UpdateTaskMemberPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	userId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type UpdateTaskMember200 = TaskMemberEntity;
export type UpdateTaskMemberMutationRequest = UpdateTaskMemberDto;
export type UpdateTaskMemberMutationResponse = TaskMemberEntity;
export type UpdateTaskMemberMutation = {
	Response: UpdateTaskMemberMutationResponse;
	Request: UpdateTaskMemberMutationRequest;
	PathParams: UpdateTaskMemberPathParams;
};
