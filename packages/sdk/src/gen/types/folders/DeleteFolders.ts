import type { DeleteFoldersResponse } from '../DeleteFoldersResponse';
import type { DeleteManyFoldersDto } from '../DeleteManyFoldersDto';

export type DeleteFolders200 = DeleteFoldersResponse;
export type DeleteFoldersMutationRequest = DeleteManyFoldersDto;
export type DeleteFoldersMutationResponse = DeleteFoldersResponse;
export type DeleteFoldersMutation = {
	Response: DeleteFoldersMutationResponse;
	Request: DeleteFoldersMutationRequest;
};
