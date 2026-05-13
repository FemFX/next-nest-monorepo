import type { TaskMemberEntity } from '../TaskMemberEntity';

export type DeleteTaskMemberPathParams = {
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
export type DeleteTaskMember200 = TaskMemberEntity;
export type DeleteTaskMemberMutationResponse = TaskMemberEntity;
export type DeleteTaskMemberMutation = {
	Response: DeleteTaskMemberMutationResponse;
	PathParams: DeleteTaskMemberPathParams;
};
