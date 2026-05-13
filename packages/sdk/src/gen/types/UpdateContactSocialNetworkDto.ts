import type { SocialNetwork } from './SocialNetwork';

export type UpdateContactSocialNetworkDto = {
	/**
	 * @type string | undefined
	 */
	platform?: SocialNetwork;
	/**
	 * @description Логин
	 * @type string | undefined
	 */
	username?: string;
};
