import type { ContactOnCounterpartyEntity } from '../ContactOnCounterpartyEntity';

export type DeleteCounterpartyContactPathParams = {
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
export type DeleteCounterpartyContact200 = ContactOnCounterpartyEntity;
export type DeleteCounterpartyContactMutationResponse =
	ContactOnCounterpartyEntity;
export type DeleteCounterpartyContactMutation = {
	Response: DeleteCounterpartyContactMutationResponse;
	PathParams: DeleteCounterpartyContactPathParams;
};
