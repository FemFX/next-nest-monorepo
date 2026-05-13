import type { ProjectIssueEntity } from '../ProjectIssueEntity';

export type GetProjectIssuePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectIssue200 = ProjectIssueEntity;
export type GetProjectIssueQueryResponse = ProjectIssueEntity;
export type GetProjectIssueQuery = {
	Response: GetProjectIssueQueryResponse;
	PathParams: GetProjectIssuePathParams;
};
