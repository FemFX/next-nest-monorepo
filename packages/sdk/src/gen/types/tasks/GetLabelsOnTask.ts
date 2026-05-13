import type { GetLabelsOnTaskResponse } from '../GetLabelsOnTaskResponse';

export type GetLabelsOnTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type GetLabelsOnTask200 = GetLabelsOnTaskResponse;
export type GetLabelsOnTaskQueryResponse = GetLabelsOnTaskResponse;
export type GetLabelsOnTaskQuery = {
	Response: GetLabelsOnTaskQueryResponse;
	PathParams: GetLabelsOnTaskPathParams;
};
