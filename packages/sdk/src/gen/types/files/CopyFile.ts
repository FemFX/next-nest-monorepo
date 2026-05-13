import type { CopyFileDto } from '../CopyFileDto';
import type { FileEntity } from '../FileEntity';

export type CopyFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CopyFile200 = FileEntity;
export type CopyFileMutationRequest = CopyFileDto;
export type CopyFileMutationResponse = FileEntity;
export type CopyFileMutation = {
	Response: CopyFileMutationResponse;
	Request: CopyFileMutationRequest;
	PathParams: CopyFilePathParams;
};
