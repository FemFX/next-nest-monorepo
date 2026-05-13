import type { FileEntity } from '../FileEntity';

export type GenerateProjectContractPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GenerateProjectContract200 = FileEntity;
export type GenerateProjectContractMutationResponse = FileEntity;
export type GenerateProjectContractMutation = {
	Response: GenerateProjectContractMutationResponse;
	PathParams: GenerateProjectContractPathParams;
};
