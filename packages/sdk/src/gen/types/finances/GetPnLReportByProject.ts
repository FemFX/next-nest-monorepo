import type { GetPnLReportByProjectResponse } from '../GetPnLReportByProjectResponse';

export type GetPnLReportByProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetPnLReportByProject200 = GetPnLReportByProjectResponse;
export type GetPnLReportByProjectQueryResponse = GetPnLReportByProjectResponse;
export type GetPnLReportByProjectQuery = {
	Response: GetPnLReportByProjectQueryResponse;
	PathParams: GetPnLReportByProjectPathParams;
};
