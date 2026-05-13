import type { CreateProjectSpecificationLinesDto } from '../CreateProjectSpecificationLinesDto';

export type CreateProjectSpecificationLinesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectSpecificationLines200 = unknown;
export type CreateProjectSpecificationLinesMutationRequest =
	CreateProjectSpecificationLinesDto;
export type CreateProjectSpecificationLinesMutationResponse = unknown;
export type CreateProjectSpecificationLinesMutation = {
	Response: CreateProjectSpecificationLinesMutationResponse;
	Request: CreateProjectSpecificationLinesMutationRequest;
	PathParams: CreateProjectSpecificationLinesPathParams;
};
