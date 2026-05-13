import type { ContactOnCounterpartyEntity } from '../ContactOnCounterpartyEntity';
import type { CreateContactOnCounterpartyDto } from '../CreateContactOnCounterpartyDto';

export type CreateCounterpartyContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	counterpartyId: number;
};
export type CreateCounterpartyContact200 = ContactOnCounterpartyEntity;
export type CreateCounterpartyContactMutationRequest =
	CreateContactOnCounterpartyDto;
export type CreateCounterpartyContactMutationResponse =
	ContactOnCounterpartyEntity;
export type CreateCounterpartyContactMutation = {
	Response: CreateCounterpartyContactMutationResponse;
	Request: CreateCounterpartyContactMutationRequest;
	PathParams: CreateCounterpartyContactPathParams;
};
