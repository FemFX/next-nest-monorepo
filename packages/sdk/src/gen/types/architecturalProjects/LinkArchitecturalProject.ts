import type { LinkArchitecturalProject } from '../LinkArchitecturalProject';

export type LinkArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type LinkArchitecturalProject200 = unknown;
export type LinkArchitecturalProjectMutationRequest = LinkArchitecturalProject;
export type LinkArchitecturalProjectMutationResponse = unknown;
export type LinkArchitecturalProjectMutation = {
	Response: LinkArchitecturalProjectMutationResponse;
	Request: LinkArchitecturalProjectMutationRequest;
	PathParams: LinkArchitecturalProjectPathParams;
};
