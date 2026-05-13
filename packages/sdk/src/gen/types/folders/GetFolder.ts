import type { FolderTreeEntity } from '../FolderTreeEntity';

export type GetFolderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetFolder200 = FolderTreeEntity;
export type GetFolderQueryResponse = FolderTreeEntity;
export type GetFolderQuery = {
	Response: GetFolderQueryResponse;
	PathParams: GetFolderPathParams;
};
