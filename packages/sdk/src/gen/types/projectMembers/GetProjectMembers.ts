import type { GetProjectMembersResponse } from '../GetProjectMembersResponse';

export type GetProjectMembersPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectMembers200 = GetProjectMembersResponse;
export type GetProjectMembersQueryResponse = GetProjectMembersResponse;
export type GetProjectMembersQuery = {
	Response: GetProjectMembersQueryResponse;
	PathParams: GetProjectMembersPathParams;
};
