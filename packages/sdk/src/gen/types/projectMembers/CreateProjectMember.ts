import type { CreateProjectMemberDto } from '../CreateProjectMemberDto';
import type { ProjectMemberEntity } from '../ProjectMemberEntity';

export type CreateProjectMemberPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectMember200 = ProjectMemberEntity;
export type CreateProjectMemberMutationRequest = CreateProjectMemberDto;
export type CreateProjectMemberMutationResponse = ProjectMemberEntity;
export type CreateProjectMemberMutation = {
	Response: CreateProjectMemberMutationResponse;
	Request: CreateProjectMemberMutationRequest;
	PathParams: CreateProjectMemberPathParams;
};
