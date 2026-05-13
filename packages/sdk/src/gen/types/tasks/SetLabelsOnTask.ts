import type { ProcessTaskLabelRelationsDto } from '../ProcessTaskLabelRelationsDto';

export type SetLabelsOnTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type SetLabelsOnTask200 = unknown;
export type SetLabelsOnTaskMutationRequest = ProcessTaskLabelRelationsDto;
export type SetLabelsOnTaskMutationResponse = unknown;
export type SetLabelsOnTaskMutation = {
	Response: SetLabelsOnTaskMutationResponse;
	Request: SetLabelsOnTaskMutationRequest;
	PathParams: SetLabelsOnTaskPathParams;
};
