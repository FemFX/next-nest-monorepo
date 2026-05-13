import type { GetCashFlowReportResponse } from '../GetCashFlowReportResponse';

export type GetCashFlowReportQueryParams = {
	/**
	 * @type number | undefined
	 */
	year?: number;
};
export type GetCashFlowReport200 = GetCashFlowReportResponse;
export type GetCashFlowReportQueryResponse = GetCashFlowReportResponse;
export type GetCashFlowReportQuery = {
	Response: GetCashFlowReportQueryResponse;
	QueryParams: GetCashFlowReportQueryParams;
};
