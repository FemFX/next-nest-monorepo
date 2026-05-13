import type { ArchitecturalProjectEntity } from '../ArchitecturalProjectEntity';
import type { CreateArchitecturalProjectDto } from '../CreateArchitecturalProjectDto';

export type CreateArchitecturalProject200 = ArchitecturalProjectEntity;
export type CreateArchitecturalProjectMutationRequest =
	CreateArchitecturalProjectDto;
export type CreateArchitecturalProjectMutationResponse =
	ArchitecturalProjectEntity;
export type CreateArchitecturalProjectMutation = {
	Response: CreateArchitecturalProjectMutationResponse;
	Request: CreateArchitecturalProjectMutationRequest;
};
