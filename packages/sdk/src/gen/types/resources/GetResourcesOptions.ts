import type { GetResourcesOptionsResponse } from '../GetResourcesOptionsResponse';

export type GetResourcesOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithWorkId?: number;
};
export type GetResourcesOptions200 = GetResourcesOptionsResponse;
export type GetResourcesOptionsQueryResponse = GetResourcesOptionsResponse;
export type GetResourcesOptionsQuery = {
	Response: GetResourcesOptionsQueryResponse;
	QueryParams: GetResourcesOptionsQueryParams;
};
