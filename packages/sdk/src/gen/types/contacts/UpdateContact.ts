import type { ContactEntity } from '../ContactEntity';
import type { UpdateContactDto } from '../UpdateContactDto';

export type UpdateContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateContact200 = ContactEntity;
export type UpdateContactMutationRequest = UpdateContactDto;
export type UpdateContactMutationResponse = ContactEntity;
export type UpdateContactMutation = {
	Response: UpdateContactMutationResponse;
	Request: UpdateContactMutationRequest;
	PathParams: UpdateContactPathParams;
};
