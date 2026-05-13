import type { ContactSocialNetworkEntity } from '../ContactSocialNetworkEntity';
import type { CreateContactSocialNetworkDto } from '../CreateContactSocialNetworkDto';

export type CreateContactSocialNetworkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CreateContactSocialNetwork200 = ContactSocialNetworkEntity;
export type CreateContactSocialNetworkMutationRequest =
	CreateContactSocialNetworkDto;
export type CreateContactSocialNetworkMutationResponse =
	ContactSocialNetworkEntity;
export type CreateContactSocialNetworkMutation = {
	Response: CreateContactSocialNetworkMutationResponse;
	Request: CreateContactSocialNetworkMutationRequest;
	PathParams: CreateContactSocialNetworkPathParams;
};
