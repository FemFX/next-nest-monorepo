import type { CreateProjectIssueDto } from '../CreateProjectIssueDto';
import type { ProjectIssueEntity } from '../ProjectIssueEntity';

export type CreateProjectIssuePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type CreateProjectIssue200 = ProjectIssueEntity;
export type CreateProjectIssueMutationRequest = CreateProjectIssueDto;
export type CreateProjectIssueMutationResponse = ProjectIssueEntity;
export type CreateProjectIssueMutation = {
	Response: CreateProjectIssueMutationResponse;
	Request: CreateProjectIssueMutationRequest;
	PathParams: CreateProjectIssuePathParams;
};
