import { ContactSocialNetwork, SocialNetwork } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';

const properties = {
	platform: t.Reference<SocialNetwork>('SocialNetwork', {
		description: 'Социальная сеть',
	}),
	username: t.String({ description: 'Логин', minLength: 1, maxLength: 255 }),
	url: t.String({ description: 'Ссылка', readOnly: true }),
	contactId: idType({
		title: 'Идентификатор контакта',
		description: 'Идентификатор контакта',
	}),
};

export const ContactSocialNetworkEntity = t.Composite([
	BaseEntity,
	t.Object({
		platform: properties.platform,
		username: properties.username,
		url: properties.url,
		contactId: properties.contactId,
	}),
]);

const socialNetworkPrefix: Record<SocialNetwork, string> = {
	[SocialNetwork.VK]: 'https://vk.me/',
	[SocialNetwork.Telegram]: 'https://t.me/',
	[SocialNetwork.WhatsApp]: 'https://wa.me/',
	[SocialNetwork.YouTube]: 'https://youtube.com/channel/',
};

export function mapContactSocialNetwork(
	props: ContactSocialNetwork,
): typeof ContactSocialNetworkEntity.static {
	return {
		...props,
		url: `${socialNetworkPrefix[props.platform]}${props.username}`,
	};
}

export const CreateContactSocialNetworkDto = t.Object({
	platform: properties.platform,
	username: properties.username,
});

export const UpdateContactSocialNetworkDto = t.Partial(
	t.Object({
		platform: properties.platform,
		username: properties.username,
	}),
);
