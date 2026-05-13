import type { GetProjectIssuesResponse } from '../GetProjectIssuesResponse';
import type { ProjectIssueType } from '../ProjectIssueType';

export type GetProjectIssuesQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: ProjectIssueType;
	/**
	 * @type number | undefined
	 */
	projectWorkId?: number;
	/**
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectIssues200 = GetProjectIssuesResponse;
export type GetProjectIssuesQueryResponse = GetProjectIssuesResponse;
export type GetProjectIssuesQuery = {
	Response: GetProjectIssuesQueryResponse;
	QueryParams: GetProjectIssuesQueryParams;
};
