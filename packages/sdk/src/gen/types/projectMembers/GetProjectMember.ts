import type { ProjectMemberEntity } from '../ProjectMemberEntity';

export type GetProjectMemberPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	userId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectMember200 = ProjectMemberEntity;
export type GetProjectMemberQueryResponse = ProjectMemberEntity;
export type GetProjectMemberQuery = {
	Response: GetProjectMemberQueryResponse;
	PathParams: GetProjectMemberPathParams;
};
