import type { CreateWorkActDto } from '../CreateWorkActDto';
import type { WorkActEntity } from '../WorkActEntity';

export type CreateWorkAct200 = WorkActEntity;
export type CreateWorkActMutationRequest = CreateWorkActDto;
export type CreateWorkActMutationResponse = WorkActEntity;
export type CreateWorkActMutation = {
	Response: CreateWorkActMutationResponse;
	Request: CreateWorkActMutationRequest;
};
