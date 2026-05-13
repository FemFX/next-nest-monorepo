import type { UpdateManyTasksDto } from '../UpdateManyTasksDto';
import type { UpdateTasksResponse } from '../UpdateTasksResponse';

export type UpdateTasks200 = UpdateTasksResponse;
export type UpdateTasksMutationRequest = UpdateManyTasksDto;
export type UpdateTasksMutationResponse = UpdateTasksResponse;
export type UpdateTasksMutation = {
	Response: UpdateTasksMutationResponse;
	Request: UpdateTasksMutationRequest;
};
