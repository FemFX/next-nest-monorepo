import type { ContactSocialNetworkEntity } from '../ContactSocialNetworkEntity';

export type GetContactSocialNetworkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetContactSocialNetwork200 = ContactSocialNetworkEntity;
export type GetContactSocialNetworkQueryResponse = ContactSocialNetworkEntity;
export type GetContactSocialNetworkQuery = {
	Response: GetContactSocialNetworkQueryResponse;
	PathParams: GetContactSocialNetworkPathParams;
};
