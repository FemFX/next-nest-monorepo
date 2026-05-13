import type { GetProjectReportsResponse } from '../GetProjectReportsResponse';

export type GetProjectReportsQueryParams = {
	/**
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @type boolean | undefined
	 */
	isOpen?: boolean;
};
export type GetProjectReports200 = GetProjectReportsResponse;
export type GetProjectReportsQueryResponse = GetProjectReportsResponse;
export type GetProjectReportsQuery = {
	Response: GetProjectReportsQueryResponse;
	QueryParams: GetProjectReportsQueryParams;
};
