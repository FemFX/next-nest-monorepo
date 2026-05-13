import type { AssignTasksDto } from '../AssignTasksDto';
import type { CreateTasksEntityResponse } from '../CreateTasksEntityResponse';

export type CreateTasksEntity200 = CreateTasksEntityResponse;
export type CreateTasksEntityMutationRequest = AssignTasksDto;
export type CreateTasksEntityMutationResponse = CreateTasksEntityResponse;
export type CreateTasksEntityMutation = {
	Response: CreateTasksEntityMutationResponse;
	Request: CreateTasksEntityMutationRequest;
};
