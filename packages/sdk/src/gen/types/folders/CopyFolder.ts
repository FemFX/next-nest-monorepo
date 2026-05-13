import type { CopyFolderDto } from '../CopyFolderDto';
import type { FolderEntity } from '../FolderEntity';

export type CopyFolderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CopyFolder200 = FolderEntity;
export type CopyFolderMutationRequest = CopyFolderDto;
export type CopyFolderMutationResponse = FolderEntity;
export type CopyFolderMutation = {
	Response: CopyFolderMutationResponse;
	Request: CopyFolderMutationRequest;
	PathParams: CopyFolderPathParams;
};
