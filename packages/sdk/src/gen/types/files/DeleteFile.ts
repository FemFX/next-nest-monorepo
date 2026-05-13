import type { FileEntity } from '../FileEntity';

export type DeleteFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteFile200 = FileEntity;
export type DeleteFileMutationResponse = FileEntity;
export type DeleteFileMutation = {
	Response: DeleteFileMutationResponse;
	PathParams: DeleteFilePathParams;
};
