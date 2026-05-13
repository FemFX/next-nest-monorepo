import type { CreateResourceDto } from '../CreateResourceDto';
import type { ResourceEntity } from '../ResourceEntity';

export type CreateResource200 = ResourceEntity;
export type CreateResourceMutationRequest = CreateResourceDto;
export type CreateResourceMutationResponse = ResourceEntity;
export type CreateResourceMutation = {
	Response: CreateResourceMutationResponse;
	Request: CreateResourceMutationRequest;
};
