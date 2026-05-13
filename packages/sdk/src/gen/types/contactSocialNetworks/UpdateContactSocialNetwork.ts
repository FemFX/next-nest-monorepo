import type { ContactSocialNetworkEntity } from '../ContactSocialNetworkEntity';
import type { UpdateContactSocialNetworkDto } from '../UpdateContactSocialNetworkDto';

export type UpdateContactSocialNetworkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateContactSocialNetwork200 = ContactSocialNetworkEntity;
export type UpdateContactSocialNetworkMutationRequest =
	UpdateContactSocialNetworkDto;
export type UpdateContactSocialNetworkMutationResponse =
	ContactSocialNetworkEntity;
export type UpdateContactSocialNetworkMutation = {
	Response: UpdateContactSocialNetworkMutationResponse;
	Request: UpdateContactSocialNetworkMutationRequest;
	PathParams: UpdateContactSocialNetworkPathParams;
};
