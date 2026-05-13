import type { GetArchitecturalProjectMembersResponse } from '../GetArchitecturalProjectMembersResponse';

export type GetArchitecturalProjectMembersPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetArchitecturalProjectMembers200 =
	GetArchitecturalProjectMembersResponse;
export type GetArchitecturalProjectMembersQueryResponse =
	GetArchitecturalProjectMembersResponse;
export type GetArchitecturalProjectMembersQuery = {
	Response: GetArchitecturalProjectMembersQueryResponse;
	PathParams: GetArchitecturalProjectMembersPathParams;
};
