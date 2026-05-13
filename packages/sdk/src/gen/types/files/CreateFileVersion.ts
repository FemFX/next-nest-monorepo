import type { CreateFileVersionDto } from '../CreateFileVersionDto';
import type { FileEntity } from '../FileEntity';

export type CreateFileVersionPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CreateFileVersion200 = FileEntity;
export type CreateFileVersionMutationRequest = CreateFileVersionDto;
export type CreateFileVersionMutationResponse = FileEntity;
export type CreateFileVersionMutation = {
	Response: CreateFileVersionMutationResponse;
	Request: CreateFileVersionMutationRequest;
	PathParams: CreateFileVersionPathParams;
};
