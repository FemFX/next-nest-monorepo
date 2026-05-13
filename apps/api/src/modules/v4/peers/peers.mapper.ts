import { Prisma } from '@prisma/client';
import { MessageEntity, PeerEntity } from '@repo/api-contracts';
import {
	attachmentInclude,
	mapAttachment,
} from 'src/modules/v1/polymorphic/attachments/models';

export const peerSelect = {
	id: true,
	title: true,
	type: true,
	participants: {
		select: {
			lastReadAt: true,
			userId: true,
			user: {
				select: {
					displayName: true,
					avatarId: true,
				},
			},
		},
	},
	messages: {
		select: {
			id: true,
			text: true,
			// attachments: { include: attachmentInclude },
			senderId: true,
			sender: {
				select: {
					displayName: true,
				},
			},
			createdAt: true,
		},
		orderBy: {
			createdAt: 'desc',
		},
		take: 1,
	},
	createdAt: true,
	updatedAt: true,
} satisfies Prisma.PeerSelect;

export type PeerProps = Prisma.PeerGetPayload<{
	select: typeof peerSelect;
}>;

export function mapPeerEntity(
	currentUserId: number,
	props: PeerProps,
): PeerEntity {
	const lastMessage = props.messages[0];

	let id = -props.id;
	let title = props.title;

	if (props.type === 'Self') {
		title = 'Избранное';
		id = currentUserId;
	}
	if (props.type === 'Direct') {
		const user = props.participants.find((u) => u.userId !== currentUserId);
		if (user) {
			title = user.user.displayName;
			id = user.userId;
		}
	}

	return {
		id,
		title,
		type: props.type,
		participants: props.participants.map(({ user, userId, lastReadAt }) => ({
			user: {
				id: userId,
				displayName: user.displayName,
				avatarId: user.avatarId,
			},
			lastReadAt,
		})),
		lastMessage: lastMessage
			? {
					id: lastMessage.id,
					text: lastMessage.text || 'Вложение',
					senderId: lastMessage.senderId,
					senderName: lastMessage.sender.displayName,
					createdAt: props.createdAt,
				}
			: null,
		createdAt: props.createdAt,
		updatedAt: props.updatedAt,
	};
}

export function getMapPeerEntity(userId: number) {
	return (props: PeerProps) => mapPeerEntity(userId, props);
}

export const messageSelect = {
	id: true,
	text: true,
	senderId: true,
	sender: {
		select: {
			displayName: true,
			avatarId: true,
		},
	},
	replyTo: {
		include: {
			sender: {
				select: {
					displayName: true,
					avatarId: true,
				},
			},
		},
	},
	createdAt: true,
	attachments: { include: attachmentInclude },
} satisfies Prisma.MessageSelect;

export type MessageProps = Prisma.MessageGetPayload<{
	select: typeof messageSelect;
}>;

export function mapMessageEntity(props: MessageProps): MessageEntity {
	return {
		id: props.id,
		text: props.text,
		sender: {
			id: props.senderId,
			displayName: props.sender.displayName,
			avatarId: props.sender.avatarId,
		},
		createdAt: props.createdAt,
		attachments: props.attachments.map(mapAttachment),
		replyTo: props.replyTo
			? {
					id: props.replyTo.id,
					text: props.replyTo.text,
					sender: {
						id: props.replyTo.senderId,
						displayName: props.replyTo.sender.displayName,
						avatarId: props.replyTo.sender.avatarId,
					},
				}
			: undefined,
	};
}
