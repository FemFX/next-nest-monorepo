import type { ArchitecturalProjectMemberEntity } from '../ArchitecturalProjectMemberEntity';

export type GetArchitecturalProjectMemberPathParams = {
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
export type GetArchitecturalProjectMember200 = ArchitecturalProjectMemberEntity;
export type GetArchitecturalProjectMemberQueryResponse =
	ArchitecturalProjectMemberEntity;
export type GetArchitecturalProjectMemberQuery = {
	Response: GetArchitecturalProjectMemberQueryResponse;
	PathParams: GetArchitecturalProjectMemberPathParams;
};
