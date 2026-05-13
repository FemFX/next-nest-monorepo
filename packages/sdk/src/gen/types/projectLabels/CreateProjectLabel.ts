import type { CreateProjectLabelDto } from '../CreateProjectLabelDto';
import type { ProjectLabelEntity } from '../ProjectLabelEntity';

export type CreateProjectLabel200 = ProjectLabelEntity;
export type CreateProjectLabelMutationRequest = CreateProjectLabelDto;
export type CreateProjectLabelMutationResponse = ProjectLabelEntity;
export type CreateProjectLabelMutation = {
	Response: CreateProjectLabelMutationResponse;
	Request: CreateProjectLabelMutationRequest;
};
