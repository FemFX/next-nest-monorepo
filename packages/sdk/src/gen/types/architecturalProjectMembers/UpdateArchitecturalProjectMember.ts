import type { ArchitecturalProjectMemberEntity } from '../ArchitecturalProjectMemberEntity';
import type { UpdateArchitecturalProjectMemberDto } from '../UpdateArchitecturalProjectMemberDto';

export type UpdateArchitecturalProjectMemberPathParams = {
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
export type UpdateArchitecturalProjectMember200 =
	ArchitecturalProjectMemberEntity;
export type UpdateArchitecturalProjectMemberMutationRequest =
	UpdateArchitecturalProjectMemberDto;
export type UpdateArchitecturalProjectMemberMutationResponse =
	ArchitecturalProjectMemberEntity;
export type UpdateArchitecturalProjectMemberMutation = {
	Response: UpdateArchitecturalProjectMemberMutationResponse;
	Request: UpdateArchitecturalProjectMemberMutationRequest;
	PathParams: UpdateArchitecturalProjectMemberPathParams;
};
