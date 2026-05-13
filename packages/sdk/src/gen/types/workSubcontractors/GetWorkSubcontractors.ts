import type { GetWorkSubcontractorsResponse } from '../GetWorkSubcontractorsResponse';

export type GetWorkSubcontractorsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type GetWorkSubcontractors200 = GetWorkSubcontractorsResponse;
export type GetWorkSubcontractorsQueryResponse = GetWorkSubcontractorsResponse;
export type GetWorkSubcontractorsQuery = {
	Response: GetWorkSubcontractorsQueryResponse;
	PathParams: GetWorkSubcontractorsPathParams;
};
