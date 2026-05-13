import type { SocialNetwork } from './SocialNetwork';

export type CreateContactSocialNetworkDto = {
	/**
	 * @type string
	 */
	platform: SocialNetwork;
	/**
	 * @description Логин
	 * @type string
	 */
	username: string;
};
