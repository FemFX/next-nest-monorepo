import type { UnLinkArchitecturalProject } from '../UnLinkArchitecturalProject';

export type UnlinkArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UnlinkArchitecturalProject200 = unknown;
export type UnlinkArchitecturalProjectMutationRequest =
	UnLinkArchitecturalProject;
export type UnlinkArchitecturalProjectMutationResponse = unknown;
export type UnlinkArchitecturalProjectMutation = {
	Response: UnlinkArchitecturalProjectMutationResponse;
	Request: UnlinkArchitecturalProjectMutationRequest;
	PathParams: UnlinkArchitecturalProjectPathParams;
};
