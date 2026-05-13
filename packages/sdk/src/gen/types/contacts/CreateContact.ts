import type { ContactEntity } from '../ContactEntity';
import type { CreateContactDto } from '../CreateContactDto';

export type CreateContact200 = ContactEntity;
export type CreateContactMutationRequest = CreateContactDto;
export type CreateContactMutationResponse = ContactEntity;
export type CreateContactMutation = {
	Response: CreateContactMutationResponse;
	Request: CreateContactMutationRequest;
};
