import type { ContactSocialNetworkEntity } from '../ContactSocialNetworkEntity';

export type DeleteContactSocialNetworkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteContactSocialNetwork200 = ContactSocialNetworkEntity;
export type DeleteContactSocialNetworkMutationResponse =
	ContactSocialNetworkEntity;
export type DeleteContactSocialNetworkMutation = {
	Response: DeleteContactSocialNetworkMutationResponse;
	PathParams: DeleteContactSocialNetworkPathParams;
};
