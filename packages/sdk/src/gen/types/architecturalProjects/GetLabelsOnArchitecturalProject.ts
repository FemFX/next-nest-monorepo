import type { GetLabelsOnArchitecturalProjectResponse } from '../GetLabelsOnArchitecturalProjectResponse';

export type GetLabelsOnArchitecturalProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetLabelsOnArchitecturalProject200 =
	GetLabelsOnArchitecturalProjectResponse;
export type GetLabelsOnArchitecturalProjectQueryResponse =
	GetLabelsOnArchitecturalProjectResponse;
export type GetLabelsOnArchitecturalProjectQuery = {
	Response: GetLabelsOnArchitecturalProjectQueryResponse;
	PathParams: GetLabelsOnArchitecturalProjectPathParams;
};
