import type { ProcessProjectLabelRelationsDto } from '../ProcessProjectLabelRelationsDto';

export type SetLabelsOnArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type SetLabelsOnArchitecturalProject200 = unknown;
export type SetLabelsOnArchitecturalProjectMutationRequest =
	ProcessProjectLabelRelationsDto;
export type SetLabelsOnArchitecturalProjectMutationResponse = unknown;
export type SetLabelsOnArchitecturalProjectMutation = {
	Response: SetLabelsOnArchitecturalProjectMutationResponse;
	Request: SetLabelsOnArchitecturalProjectMutationRequest;
	PathParams: SetLabelsOnArchitecturalProjectPathParams;
};
