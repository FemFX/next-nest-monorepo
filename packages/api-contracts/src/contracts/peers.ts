import { initContract } from '@ts-rest/core';
import { intId, z } from '../shared/zod';

const c = initContract();

export const PeerType: {
	Self: 'Self';
	Direct: 'Direct';
	Group: 'Group';
} = {
	Self: 'Self',
	Direct: 'Direct',
	Group: 'Group',
};

export type PeerType = (typeof PeerType)[keyof typeof PeerType];

export const PeerTypeEnum = z.nativeEnum(PeerType);

const UserSchema = z.object({
	id: intId,
	displayName: z.string(),
	avatarId: z.string().nullish(),
});

const StorageObjectSchema = z.object({
	id: z.string(),
	hash: z.string(),
	size: z.bigint(),
	extension: z.string(),
	originalFilename: z.string(),
	mimeType: z.string(),
	hasThumbnail: z.boolean(),
	uploadedAt: z.coerce.date().readonly(),
});

export const MessageSchema = z.object({
	id: intId,
	text: z.string(),
	sender: UserSchema,
	createdAt: z.coerce.date().readonly(),
	replyTo: z
		.object({
			sender: UserSchema,
			text: z.string(),
			id: intId,
		})
		.optional(),
	attachments: z.array(
		z.object({
			id: intId,
			createdAt: z.coerce.date().readonly(),
			updatedAt: z.coerce.date().readonly(),
			order: z.number(),
			title: z.string(),
			object: StorageObjectSchema,
			ownerId: intId.nullish(),
			// TODO
			entityType: z.string().optional(),
			entityId: intId.optional(),
		}),
	),
});

export type MessageEntity = z.infer<typeof MessageSchema>;

export const PeerSchema = z.object({
	id: z.coerce.number().describe('Уникальный идентификатор'),
	title: z.string(),
	type: PeerTypeEnum,
	participants: z.array(
		z.object({ user: UserSchema, lastReadAt: z.coerce.date() }),
	),
	lastMessage: z
		.object({
			id: intId,
			text: z.string(),
			senderId: intId,
			senderName: z.string(),
			createdAt: z.coerce.date().readonly(),
		})
		.nullish(),
	createdAt: z.coerce.date().readonly(),
	updatedAt: z.coerce.date().readonly(),
});

export type PeerEntity = z.infer<typeof PeerSchema>;

export const CreatePeerSchema = z.object({
	title: z.string(),
	type: PeerTypeEnum,
	participantIds: z.array(intId),
});

export type CreatePeerDto = z.infer<typeof CreatePeerSchema>;

export const SendMessageSchema = z.object({
	text: z.string(),
	replyToId: intId.optional(),
	attachments: z.optional(
		z.array(
			z.object({
				title: z.string(),
				objectId: z.string(),
				order: z.number(),
			}),
		),
	),
});

export type SendMessageDto = z.infer<typeof SendMessageSchema>;

export const peersRouter = c.router(
	{
		getPeers: {
			method: 'GET',
			path: '',
			responses: {
				200: z.array(PeerSchema),
			},
		},
		getPeer: {
			method: 'GET',
			path: '/:peerId',
			pathParams: z.object({
				peerId: z.coerce.number().describe('Уникальный идентификатор'),
			}),
			responses: {
				200: PeerSchema,
				404: null,
			},
		},
		createPeer: {
			method: 'POST',
			path: '',
			body: CreatePeerSchema,
			responses: {
				201: PeerSchema,
			},
		},
		getMessages: {
			method: 'GET',
			path: '/:peerId/messages',
			pathParams: z.object({
				peerId: z.coerce.number().describe('Уникальный идентификатор'),
			}),
			responses: {
				200: z.array(MessageSchema),
			},
		},
		sendMessage: {
			method: 'POST',
			path: '/:peerId/messages',
			pathParams: z.object({
				peerId: z.coerce.number().describe('Уникальный идентификатор'),
			}),
			body: SendMessageSchema,
			responses: {
				201: MessageSchema,
			},
		},
		deleteMessage: {
			method: 'DELETE',
			path: '/:peerId/messages/:messageId',
			pathParams: z.object({
				peerId: z.coerce.number().describe('Уникальный идентификатор'),
				messageId: z.coerce.number().describe('Идентификатор сообщения'),
			}),
			responses: {
				204: null,
				404: null,
			},
		},
	},
	{
		pathPrefix: '/peers',
	},
);
