import {
	ConnectedSocket,
	OnGatewayConnection,
	OnGatewayDisconnect,
	SubscribeMessage,
	WebSocketGateway,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { parseCookies } from '../../../libs/cookie-controller';
import { sessionCookieName } from '../../v1/auth/auth/lib/constants';
import { SessionsService } from '../../v1/auth/sessions/sessions.service';

@WebSocketGateway({
	cors: {
		origin: [process.env.CLIENT_URL],
		credentials: true,
	},
	namespace: 'presence',
})
export class PresenceGateway
	implements OnGatewayConnection, OnGatewayDisconnect
{
	private readonly onlineUsers: Map<number, Socket> = new Map();

	constructor(private readonly sessionsService: SessionsService) {}

	async handleConnection(client: Socket) {
		const cookies = parseCookies(client.handshake.headers.cookie || '');
		const token = cookies.get(sessionCookieName);

		if (!token) {
			client.disconnect();
			return;
		}

		const result = await this.sessionsService.validateSession(token);
		if (!result) {
			client.disconnect();
			return;
		}

		this.onlineUsers.set(result.user.id, client);

		this.broadcastOnlineUsers();
	}

	handleDisconnect(client: Socket) {
		let userIdToRemove: number | undefined;
		for (const [userId, socket] of this.onlineUsers.entries()) {
			if (socket === client) {
				userIdToRemove = userId;
				break;
			}
		}
		if (userIdToRemove) {
			this.onlineUsers.delete(userIdToRemove);
			this.broadcastOnlineUsers();
		}
	}

	private broadcastOnlineUsers() {
		const sessions = Array.from(this.onlineUsers.keys());
		for (const socket of this.onlineUsers.values()) {
			socket.emit('onlineUsers', sessions);
		}
	}

	@SubscribeMessage('getOnlineUsers')
	handleGetOnlineUsers(@ConnectedSocket() client: Socket): void {
		const sessions = Array.from(this.onlineUsers.keys());

		client.emit('onlineUsers', sessions);
	}
}
