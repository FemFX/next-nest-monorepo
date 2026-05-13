import type { GetProjectSpecificationLineOptionsResponse } from '../GetProjectSpecificationLineOptionsResponse';

export type GetProjectSpecificationLineOptionsQueryParams = {
	/**
	 * @type array | undefined
	 */
	excludeIds?: string[];
	/**
	 * @type number | undefined
	 */
	agreementId?: number;
	/**
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectSpecificationLineOptions200 =
	GetProjectSpecificationLineOptionsResponse;
export type GetProjectSpecificationLineOptionsQueryResponse =
	GetProjectSpecificationLineOptionsResponse;
export type GetProjectSpecificationLineOptionsQuery = {
	Response: GetProjectSpecificationLineOptionsQueryResponse;
	QueryParams: GetProjectSpecificationLineOptionsQueryParams;
};
