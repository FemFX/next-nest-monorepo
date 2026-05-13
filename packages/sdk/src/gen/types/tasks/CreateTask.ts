import type { CreateTaskDto } from '../CreateTaskDto';
import type { TaskEntity } from '../TaskEntity';

export type CreateTask200 = TaskEntity;
export type CreateTaskMutationRequest = CreateTaskDto;
export type CreateTaskMutationResponse = TaskEntity;
export type CreateTaskMutation = {
	Response: CreateTaskMutationResponse;
	Request: CreateTaskMutationRequest;
};
