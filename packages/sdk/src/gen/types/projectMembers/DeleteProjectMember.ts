import type { ProjectMemberEntity } from '../ProjectMemberEntity';

export type DeleteProjectMemberPathParams = {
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
export type DeleteProjectMember200 = ProjectMemberEntity;
export type DeleteProjectMemberMutationResponse = ProjectMemberEntity;
export type DeleteProjectMemberMutation = {
	Response: DeleteProjectMemberMutationResponse;
	PathParams: DeleteProjectMemberPathParams;
};
