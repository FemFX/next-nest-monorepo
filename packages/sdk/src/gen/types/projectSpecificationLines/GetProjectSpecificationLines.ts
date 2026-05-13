import type { GetProjectSpecificationLinesResponse } from '../GetProjectSpecificationLinesResponse';

export type GetProjectSpecificationLinesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectSpecificationLines200 =
	GetProjectSpecificationLinesResponse;
export type GetProjectSpecificationLinesQueryResponse =
	GetProjectSpecificationLinesResponse;
export type GetProjectSpecificationLinesQuery = {
	Response: GetProjectSpecificationLinesQueryResponse;
	PathParams: GetProjectSpecificationLinesPathParams;
};
