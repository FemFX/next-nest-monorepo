import type { FileEntity } from '../FileEntity';
import type { UpdateFileDto } from '../UpdateFileDto';

export type UpdateFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateFile200 = FileEntity;
export type UpdateFileMutationRequest = UpdateFileDto;
export type UpdateFileMutationResponse = FileEntity;
export type UpdateFileMutation = {
	Response: UpdateFileMutationResponse;
	Request: UpdateFileMutationRequest;
	PathParams: UpdateFilePathParams;
};
