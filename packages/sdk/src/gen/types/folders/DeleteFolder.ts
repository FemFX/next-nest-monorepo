import type { FolderEntity } from '../FolderEntity';

export type DeleteFolderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteFolder200 = FolderEntity;
export type DeleteFolderMutationResponse = FolderEntity;
export type DeleteFolderMutation = {
	Response: DeleteFolderMutationResponse;
	PathParams: DeleteFolderPathParams;
};
