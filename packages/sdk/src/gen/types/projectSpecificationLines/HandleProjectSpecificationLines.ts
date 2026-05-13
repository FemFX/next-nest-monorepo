import type { HandleProjectSpecificationLinesDto } from '../HandleProjectSpecificationLinesDto';

export type HandleProjectSpecificationLinesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type HandleProjectSpecificationLines200 = unknown;
export type HandleProjectSpecificationLinesMutationRequest =
	HandleProjectSpecificationLinesDto;
export type HandleProjectSpecificationLinesMutationResponse = unknown;
export type HandleProjectSpecificationLinesMutation = {
	Response: HandleProjectSpecificationLinesMutationResponse;
	Request: HandleProjectSpecificationLinesMutationRequest;
	PathParams: HandleProjectSpecificationLinesPathParams;
};
