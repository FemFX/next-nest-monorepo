import type { CreateProjectDto } from '../CreateProjectDto';
import type { ProjectEntity } from '../ProjectEntity';

export type CreateProject200 = ProjectEntity;
export type CreateProjectMutationRequest = CreateProjectDto;
export type CreateProjectMutationResponse = ProjectEntity;
export type CreateProjectMutation = {
	Response: CreateProjectMutationResponse;
	Request: CreateProjectMutationRequest;
};
