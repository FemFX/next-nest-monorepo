import type { GetProjectReportOptionsResponse } from '../GetProjectReportOptionsResponse';

export type GetProjectReportOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectReportOptions200 = GetProjectReportOptionsResponse;
export type GetProjectReportOptionsQueryResponse =
	GetProjectReportOptionsResponse;
export type GetProjectReportOptionsQuery = {
	Response: GetProjectReportOptionsQueryResponse;
	QueryParams: GetProjectReportOptionsQueryParams;
};
