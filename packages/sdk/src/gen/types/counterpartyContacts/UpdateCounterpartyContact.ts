import type { ContactOnCounterpartyEntity } from '../ContactOnCounterpartyEntity';
import type { UpdateContactOnCounterpartyDto } from '../UpdateContactOnCounterpartyDto';

export type UpdateCounterpartyContactPathParams = {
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
export type UpdateCounterpartyContact200 = ContactOnCounterpartyEntity;
export type UpdateCounterpartyContactMutationRequest =
	UpdateContactOnCounterpartyDto;
export type UpdateCounterpartyContactMutationResponse =
	ContactOnCounterpartyEntity;
export type UpdateCounterpartyContactMutation = {
	Response: UpdateCounterpartyContactMutationResponse;
	Request: UpdateCounterpartyContactMutationRequest;
	PathParams: UpdateCounterpartyContactPathParams;
};
