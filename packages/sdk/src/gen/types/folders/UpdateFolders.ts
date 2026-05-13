import type { UpdateFoldersResponse } from '../UpdateFoldersResponse';
import type { UpdateManyFoldersDto } from '../UpdateManyFoldersDto';

export type UpdateFolders200 = UpdateFoldersResponse;
export type UpdateFoldersMutationRequest = UpdateManyFoldersDto;
export type UpdateFoldersMutationResponse = UpdateFoldersResponse;
export type UpdateFoldersMutation = {
	Response: UpdateFoldersMutationResponse;
	Request: UpdateFoldersMutationRequest;
};
