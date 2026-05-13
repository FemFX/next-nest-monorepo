import type { ArchitecturalProjectMemberEntity } from '../ArchitecturalProjectMemberEntity';
import type { CreateArchitecturalProjectMemberDto } from '../CreateArchitecturalProjectMemberDto';

export type CreateArchitecturalProjectMemberPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateArchitecturalProjectMember200 =
	ArchitecturalProjectMemberEntity;
export type CreateArchitecturalProjectMemberMutationRequest =
	CreateArchitecturalProjectMemberDto;
export type CreateArchitecturalProjectMemberMutationResponse =
	ArchitecturalProjectMemberEntity;
export type CreateArchitecturalProjectMemberMutation = {
	Response: CreateArchitecturalProjectMemberMutationResponse;
	Request: CreateArchitecturalProjectMemberMutationRequest;
	PathParams: CreateArchitecturalProjectMemberPathParams;
};
