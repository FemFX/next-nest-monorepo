import type { DeleteFilesResponse } from '../DeleteFilesResponse';
import type { DeleteManyFilesDto } from '../DeleteManyFilesDto';

export type DeleteFiles200 = DeleteFilesResponse;
export type DeleteFilesMutationRequest = DeleteManyFilesDto;
export type DeleteFilesMutationResponse = DeleteFilesResponse;
export type DeleteFilesMutation = {
	Response: DeleteFilesMutationResponse;
	Request: DeleteFilesMutationRequest;
};
