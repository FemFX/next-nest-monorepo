import type { FileEntity } from '../FileEntity';

export type GetFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetFile200 = FileEntity;
export type GetFileQueryResponse = FileEntity;
export type GetFileQuery = {
	Response: GetFileQueryResponse;
	PathParams: GetFilePathParams;
};
