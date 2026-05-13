import type { CreateManyProjectMediaDto } from '../CreateManyProjectMediaDto';
import type { CreateProjectMediaBulkResponse } from '../CreateProjectMediaBulkResponse';

export type CreateProjectMediaBulk200 = CreateProjectMediaBulkResponse;
export type CreateProjectMediaBulkMutationRequest = CreateManyProjectMediaDto;
export type CreateProjectMediaBulkMutationResponse =
	CreateProjectMediaBulkResponse;
export type CreateProjectMediaBulkMutation = {
	Response: CreateProjectMediaBulkMutationResponse;
	Request: CreateProjectMediaBulkMutationRequest;
};
