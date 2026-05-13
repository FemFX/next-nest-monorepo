import type { ReorderTasksDto } from '../ReorderTasksDto';
import type { ReorderTasksResponse } from '../ReorderTasksResponse';

export type ReorderTasks200 = ReorderTasksResponse;
export type ReorderTasksMutationRequest = ReorderTasksDto;
export type ReorderTasksMutationResponse = ReorderTasksResponse;
export type ReorderTasksMutation = {
	Response: ReorderTasksMutationResponse;
	Request: ReorderTasksMutationRequest;
};
