import { SocialNetwork } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const socialNetworkTypeMapper: Record<SocialNetwork, string> = {
	[SocialNetwork.Telegram]: 'Telegram',
	[SocialNetwork.VK]: 'VK',
	[SocialNetwork.WhatsApp]: 'WhatsApp',
	[SocialNetwork.YouTube]: 'YouTube',
};
export const socialNetworkPrefixMapper: Record<SocialNetwork, string> = {
	[SocialNetwork.Telegram]: 'https://t.me/',
	[SocialNetwork.VK]: 'https://vk.com/',
	[SocialNetwork.WhatsApp]: 'https://wa.me/',
	[SocialNetwork.YouTube]: 'https://www.youtube.com/',
};
export const socialNetworkTypeOptions = getOptions(
	Object.values(SocialNetwork),
	socialNetworkTypeMapper,
);
export const socialNetworkPrefixOptions = getOptions(
	Object.values(SocialNetwork),
	socialNetworkPrefixMapper,
);
