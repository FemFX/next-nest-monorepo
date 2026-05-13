import type { GetLabelsOnProjectResponse } from '../GetLabelsOnProjectResponse';

export type GetLabelsOnProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetLabelsOnProject200 = GetLabelsOnProjectResponse;
export type GetLabelsOnProjectQueryResponse = GetLabelsOnProjectResponse;
export type GetLabelsOnProjectQuery = {
	Response: GetLabelsOnProjectQueryResponse;
	PathParams: GetLabelsOnProjectPathParams;
};
