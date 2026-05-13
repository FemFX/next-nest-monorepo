import type { GetCounterpartiesResponse } from '../GetCounterpartiesResponse';

export type GetCounterpartiesQueryParams = {
	/**
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
export type GetCounterparties200 = GetCounterpartiesResponse;
export type GetCounterpartiesQueryResponse = GetCounterpartiesResponse;
export type GetCounterpartiesQuery = {
	Response: GetCounterpartiesQueryResponse;
	QueryParams: GetCounterpartiesQueryParams;
};
