import type { CreateWorkDto } from '../CreateWorkDto';
import type { WorkEntity } from '../WorkEntity';

export type CreateWork200 = WorkEntity;
export type CreateWorkMutationRequest = CreateWorkDto;
export type CreateWorkMutationResponse = WorkEntity;
export type CreateWorkMutation = {
	Response: CreateWorkMutationResponse;
	Request: CreateWorkMutationRequest;
};
