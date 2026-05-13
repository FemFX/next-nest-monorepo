import type { CreateFolderDto } from '../CreateFolderDto';
import type { FolderEntity } from '../FolderEntity';

export type CreateFolder200 = FolderEntity;
export type CreateFolderMutationRequest = CreateFolderDto;
export type CreateFolderMutationResponse = FolderEntity;
export type CreateFolderMutation = {
	Response: CreateFolderMutationResponse;
	Request: CreateFolderMutationRequest;
};
