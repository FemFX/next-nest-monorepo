import type { CreateFilesResponse } from '../CreateFilesResponse';
import type { CreateManyFilesDto } from '../CreateManyFilesDto';

export type CreateFiles200 = CreateFilesResponse;
export type CreateFilesMutationRequest = CreateManyFilesDto;
export type CreateFilesMutationResponse = CreateFilesResponse;
export type CreateFilesMutation = {
	Response: CreateFilesMutationResponse;
	Request: CreateFilesMutationRequest;
};
