import type { ProjectIssueEntity } from '../ProjectIssueEntity';
import type { UpdateProjectIssueDto } from '../UpdateProjectIssueDto';

export type UpdateProjectIssuePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectIssue200 = ProjectIssueEntity;
export type UpdateProjectIssueMutationRequest = UpdateProjectIssueDto;
export type UpdateProjectIssueMutationResponse = ProjectIssueEntity;
export type UpdateProjectIssueMutation = {
	Response: UpdateProjectIssueMutationResponse;
	Request: UpdateProjectIssueMutationRequest;
	PathParams: UpdateProjectIssuePathParams;
};
