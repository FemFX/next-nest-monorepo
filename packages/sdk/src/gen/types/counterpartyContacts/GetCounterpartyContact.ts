import type { ContactOnCounterpartyEntity } from '../ContactOnCounterpartyEntity';

export type GetCounterpartyContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	contactId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	counterpartyId: number;
};
export type GetCounterpartyContact200 = ContactOnCounterpartyEntity;
export type GetCounterpartyContactQueryResponse = ContactOnCounterpartyEntity;
export type GetCounterpartyContactQuery = {
	Response: GetCounterpartyContactQueryResponse;
	PathParams: GetCounterpartyContactPathParams;
};
