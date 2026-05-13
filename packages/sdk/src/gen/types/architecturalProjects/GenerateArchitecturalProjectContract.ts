import type { FileEntity } from '../FileEntity';

export type GenerateArchitecturalProjectContractPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GenerateArchitecturalProjectContract200 = FileEntity;
export type GenerateArchitecturalProjectContractMutationResponse = FileEntity;
export type GenerateArchitecturalProjectContractMutation = {
	Response: GenerateArchitecturalProjectContractMutationResponse;
	PathParams: GenerateArchitecturalProjectContractPathParams;
};
