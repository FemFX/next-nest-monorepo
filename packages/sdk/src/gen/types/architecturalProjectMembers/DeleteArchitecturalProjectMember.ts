import type { ArchitecturalProjectMemberEntity } from '../ArchitecturalProjectMemberEntity';

export type DeleteArchitecturalProjectMemberPathParams = {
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
export type DeleteArchitecturalProjectMember200 =
	ArchitecturalProjectMemberEntity;
export type DeleteArchitecturalProjectMemberMutationResponse =
	ArchitecturalProjectMemberEntity;
export type DeleteArchitecturalProjectMemberMutation = {
	Response: DeleteArchitecturalProjectMemberMutationResponse;
	PathParams: DeleteArchitecturalProjectMemberPathParams;
};
