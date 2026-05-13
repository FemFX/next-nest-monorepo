import type { ProcessProjectLabelRelationsDto } from '../ProcessProjectLabelRelationsDto';

export type SetLabelsOnProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type SetLabelsOnProject200 = unknown;
export type SetLabelsOnProjectMutationRequest = ProcessProjectLabelRelationsDto;
export type SetLabelsOnProjectMutationResponse = unknown;
export type SetLabelsOnProjectMutation = {
	Response: SetLabelsOnProjectMutationResponse;
	Request: SetLabelsOnProjectMutationRequest;
	PathParams: SetLabelsOnProjectPathParams;
};
