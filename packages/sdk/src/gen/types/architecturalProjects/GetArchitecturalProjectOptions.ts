import type { GetArchitecturalProjectOptionsResponse } from '../GetArchitecturalProjectOptionsResponse';

export type GetArchitecturalProjectOptionsQueryParams = {
	/**
	 * @type array | undefined
	 */
	excludeIds?: string[];
};
export type GetArchitecturalProjectOptions200 =
	GetArchitecturalProjectOptionsResponse;
export type GetArchitecturalProjectOptionsQueryResponse =
	GetArchitecturalProjectOptionsResponse;
export type GetArchitecturalProjectOptionsQuery = {
	Response: GetArchitecturalProjectOptionsQueryResponse;
	QueryParams: GetArchitecturalProjectOptionsQueryParams;
};
