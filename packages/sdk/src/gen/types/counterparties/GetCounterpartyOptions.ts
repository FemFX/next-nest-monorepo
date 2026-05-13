import type { GetCounterpartyOptionsResponse } from '../GetCounterpartyOptionsResponse';

export type GetCounterpartyOptionsQueryParams = {
	/**
	 * @type array | undefined
	 */
	categories?: string[];
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithWorkId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithResourceId?: number;
};
export type GetCounterpartyOptions200 = GetCounterpartyOptionsResponse;
export type GetCounterpartyOptionsQueryResponse =
	GetCounterpartyOptionsResponse;
export type GetCounterpartyOptionsQuery = {
	Response: GetCounterpartyOptionsQueryResponse;
	QueryParams: GetCounterpartyOptionsQueryParams;
};
