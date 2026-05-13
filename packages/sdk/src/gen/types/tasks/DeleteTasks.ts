import type { DeleteManyTasksDto } from '../DeleteManyTasksDto';
import type { DeleteTasksResponse } from '../DeleteTasksResponse';

export type DeleteTasks200 = DeleteTasksResponse;
export type DeleteTasksMutationRequest = DeleteManyTasksDto;
export type DeleteTasksMutationResponse = DeleteTasksResponse;
export type DeleteTasksMutation = {
	Response: DeleteTasksMutationResponse;
	Request: DeleteTasksMutationRequest;
};
