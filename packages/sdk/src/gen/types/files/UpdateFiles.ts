import type { UpdateFilesResponse } from '../UpdateFilesResponse';
import type { UpdateManyFilesDto } from '../UpdateManyFilesDto';

export type UpdateFiles200 = UpdateFilesResponse;
export type UpdateFilesMutationRequest = UpdateManyFilesDto;
export type UpdateFilesMutationResponse = UpdateFilesResponse;
export type UpdateFilesMutation = {
	Response: UpdateFilesMutationResponse;
	Request: UpdateFilesMutationRequest;
};
