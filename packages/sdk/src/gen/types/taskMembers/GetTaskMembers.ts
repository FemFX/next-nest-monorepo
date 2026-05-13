import type { GetTaskMembersResponse } from '../GetTaskMembersResponse';

export type GetTaskMembersPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type GetTaskMembers200 = GetTaskMembersResponse;
export type GetTaskMembersQueryResponse = GetTaskMembersResponse;
export type GetTaskMembersQuery = {
	Response: GetTaskMembersQueryResponse;
	PathParams: GetTaskMembersPathParams;
};
