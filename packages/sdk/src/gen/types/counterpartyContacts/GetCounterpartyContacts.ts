import type { GetCounterpartyContactsResponse } from '../GetCounterpartyContactsResponse';

export type GetCounterpartyContactsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	counterpartyId: number;
};
export type GetCounterpartyContacts200 = GetCounterpartyContactsResponse;
export type GetCounterpartyContactsQueryResponse =
	GetCounterpartyContactsResponse;
export type GetCounterpartyContactsQuery = {
	Response: GetCounterpartyContactsQueryResponse;
	PathParams: GetCounterpartyContactsPathParams;
};
