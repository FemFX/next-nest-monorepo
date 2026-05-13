import type { GetPnLReportResponse } from '../GetPnLReportResponse';

export type GetPnLReportQueryParams = {
	/**
	 * @type number | undefined
	 */
	year?: number;
};
export type GetPnLReport200 = GetPnLReportResponse;
export type GetPnLReportQueryResponse = GetPnLReportResponse;
export type GetPnLReportQuery = {
	Response: GetPnLReportQueryResponse;
	QueryParams: GetPnLReportQueryParams;
};
