import type { GetWorksOptionsResponse } from '../GetWorksOptionsResponse';

export type GetWorksOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithStageId?: number;
};
export type GetWorksOptions200 = GetWorksOptionsResponse;
export type GetWorksOptionsQueryResponse = GetWorksOptionsResponse;
export type GetWorksOptionsQuery = {
	Response: GetWorksOptionsQueryResponse;
	QueryParams: GetWorksOptionsQueryParams;
};
