import type { GetContactSocialNetworksResponse } from '../GetContactSocialNetworksResponse';

export type GetContactSocialNetworksPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetContactSocialNetworks200 = GetContactSocialNetworksResponse;
export type GetContactSocialNetworksQueryResponse =
	GetContactSocialNetworksResponse;
export type GetContactSocialNetworksQuery = {
	Response: GetContactSocialNetworksQueryResponse;
	PathParams: GetContactSocialNetworksPathParams;
};
