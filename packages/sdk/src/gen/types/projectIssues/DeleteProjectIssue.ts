import type { ProjectIssueEntity } from '../ProjectIssueEntity';

export type DeleteProjectIssuePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectIssue200 = ProjectIssueEntity;
export type DeleteProjectIssueMutationResponse = ProjectIssueEntity;
export type DeleteProjectIssueMutation = {
	Response: DeleteProjectIssueMutationResponse;
	PathParams: DeleteProjectIssuePathParams;
};
