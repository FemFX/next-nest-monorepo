import type { FolderEntity } from '../FolderEntity';
import type { UpdateFolderDto } from '../UpdateFolderDto';

export type UpdateFolderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateFolder200 = FolderEntity;
export type UpdateFolderMutationRequest = UpdateFolderDto;
export type UpdateFolderMutationResponse = FolderEntity;
export type UpdateFolderMutation = {
	Response: UpdateFolderMutationResponse;
	Request: UpdateFolderMutationRequest;
	PathParams: UpdateFolderPathParams;
};
