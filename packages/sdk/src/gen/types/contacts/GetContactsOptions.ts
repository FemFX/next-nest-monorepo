import type { GetContactsOptionsResponse } from '../GetContactsOptionsResponse';

export type GetContactsOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithCounterpartyId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	excludeWithTaskId?: number;
	/**
	 * @type boolean | undefined
	 */
	unassociatedWithUserOnly?: boolean;
};
export type GetContactsOptions200 = GetContactsOptionsResponse;
export type GetContactsOptionsQueryResponse = GetContactsOptionsResponse;
export type GetContactsOptionsQuery = {
	Response: GetContactsOptionsQueryResponse;
	QueryParams: GetContactsOptionsQueryParams;
};
