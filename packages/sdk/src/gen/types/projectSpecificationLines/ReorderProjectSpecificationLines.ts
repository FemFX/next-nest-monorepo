import type { ReorderProjectSpecificationLinesBody } from '../ReorderProjectSpecificationLinesBody';

export type ReorderProjectSpecificationLinesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type ReorderProjectSpecificationLines200 = unknown;
export type ReorderProjectSpecificationLinesMutationRequest =
	ReorderProjectSpecificationLinesBody;
export type ReorderProjectSpecificationLinesMutationResponse = unknown;
export type ReorderProjectSpecificationLinesMutation = {
	Response: ReorderProjectSpecificationLinesMutationResponse;
	Request: ReorderProjectSpecificationLinesMutationRequest;
	PathParams: ReorderProjectSpecificationLinesPathParams;
};
