import {
	ConnectedSocket,
	MessageBody,
	OnGatewayConnection,
	SubscribeMessage,
	WebSocketGateway,
	WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { sessionCookieName } from '../../v1/auth/auth/lib/constants';
import { SessionUserEntity } from '../../v1/auth/sessions/entities/session-user.entity';
import { SessionsService } from '../../v1/auth/sessions/sessions.service';
import { PusherService } from '../pusher/pusher.service';
import { PeersService } from './peers.service';

@WebSocketGateway({
	cors: {
		origin: [process.env.CLIENT_URL],
		credentials: true,
	},
	namespace: 'peers',
})
export class PeersGateway implements OnGatewayConnection {
	@WebSocketServer() server!: Server;

	constructor(
		private readonly peersService: PeersService,
		private readonly pusherService: PusherService,
		private readonly sessionsService: SessionsService,
	) {}

	async handleConnection(client: Socket) {
		const cookies = client.handshake.headers.cookie;
		if (!cookies) {
			client.disconnect();
			return;
		}
		const sessionToken = this.getCookieValue(cookies, sessionCookieName);
		if (!sessionToken) {
			client.disconnect();
			return;
		}

		const result = await this.sessionsService.validateSession(sessionToken);
		if (!result) {
			client.disconnect();
			return;
		}

		client.data = { user: result.user };
	}

	@SubscribeMessage('joinPeer')
	async handleJoinPeer(
		@MessageBody() data: { peerId: number },
		@ConnectedSocket() client: Socket,
	) {
		const user: SessionUserEntity = client.data.user;
		if (!user) {
			return;
		}

		const resolvedPeerId = await this.peersService.resolvePeerId(
			data.peerId,
			user.id,
		);

		client.join(`peer:${resolvedPeerId}`);

		const messages = await this.peersService.getMessages(data.peerId, user.id);
		client.emit('initMessages', messages);
	}

	@SubscribeMessage('sendMessage')
	async handleSendMessage(
		@MessageBody() data: {
			peerId: number;
			text: string;
			attachments?: Array<{ objectId: string; title: string; order: number }>;
			replyToId: number;
		},
		@ConnectedSocket() client: Socket,
	) {
		const user: SessionUserEntity = client.data.user;
		if (!user) {
			return;
		}
		const message = await this.peersService.sendMessage(data.peerId, user.id, {
			text: data.text,
			attachments: data.attachments ?? [],
			replyToId: data.replyToId,
		});

		const resolvedPeerId = await this.peersService.resolvePeerId(
			data.peerId,
			user.id,
		);
		const participantUserIds =
			await this.peersService.getPeerParticipantUserIds(resolvedPeerId);
		const recipientIds = participantUserIds.filter((id) => id !== user.id);

		if (recipientIds.length > 0) {
			const title = 'Новое сообщение';
			const body =
				message.text.length > 100
					? `${message.text.substring(0, 100)}...`
					: message.text;

			this.pusherService
				.sendNotifications(recipientIds, title, body)
				.catch((error) => console.error(error));
		}

		this.server.to(`peer:${resolvedPeerId}`).emit('newMessage', message);
		this.server.emit('newLastMessage', {
			...message,
			peerId: data.peerId,
			senderId: user.id,
		});

		return message;
	}
	@SubscribeMessage('deleteMessage')
	async handleDeleteMessage(
		@MessageBody() data: { peerId: number; messageId: number },
		@ConnectedSocket() client: Socket,
	) {
		const user: SessionUserEntity = client.data.user;
		if (!user) {
			return;
		}

		const message = await this.peersService.deleteMessage(
			data.peerId,
			data.messageId,
			user.id,
		);

		const resolvedPeerId = await this.peersService.resolvePeerId(
			data.peerId,
			user.id,
		);

		this.server.to(`peer:${resolvedPeerId}`).emit('deleteMessage', message);

		return message;
	}
	@SubscribeMessage('updateLastRead')
	async handleUpdateLastRead(
		@MessageBody() data: { peerId: number; lastReadAt: Date },
		@ConnectedSocket() client: Socket,
	) {
		const user: SessionUserEntity = client.data.user;
		if (!user) return;

		await this.peersService.updateLastRead(
			data.peerId,
			user.id,
			new Date(data.lastReadAt),
		);
	}

	private getCookieValue(
		cookieString: string,
		cookieName: string,
	): string | null {
		const cookies = cookieString.split('; ');
		for (const cookie of cookies) {
			const [name, value] = cookie.split('=');
			if (name === cookieName) {
				return decodeURIComponent(value);
			}
		}
		return null;
	}
}
