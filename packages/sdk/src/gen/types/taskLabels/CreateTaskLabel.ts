import type { CreateTaskLabelDto } from '../CreateTaskLabelDto';
import type { TaskLabelEntity } from '../TaskLabelEntity';

export type CreateTaskLabel200 = TaskLabelEntity;
export type CreateTaskLabelMutationRequest = CreateTaskLabelDto;
export type CreateTaskLabelMutationResponse = TaskLabelEntity;
export type CreateTaskLabelMutation = {
	Response: CreateTaskLabelMutationResponse;
	Request: CreateTaskLabelMutationRequest;
};
