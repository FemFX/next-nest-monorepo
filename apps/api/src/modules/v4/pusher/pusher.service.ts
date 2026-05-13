import { Injectable } from '@nestjs/common';
import PushNotifications from '@pusher/push-notifications-server';
import Pusher from 'pusher';
@Injectable()
export class PusherService {
	private beamsClient: PushNotifications;
	private pusher: Pusher;
	constructor() {
		this.pusher = new Pusher({
			appId: process.env.PUSHER_APP_ID ?? '',
			key: process.env.PUSHER_KEY ?? '',
			secret: process.env.PUSHER_SECRET ?? '',
			cluster: 'eu',
			useTLS: true,
		});
		this.beamsClient = new PushNotifications({
			instanceId: process.env.PUSHER_INSTANCE_ID ?? '',
			secretKey: process.env.PUSHER_SECRET_KEY ?? '',
		});
	}

	async sendNotification({
		body,
		title,
		userId,
	}: { userId: number; title: string; body: string }) {
		await this.pusher.trigger(`user-${userId}`, 'my-event', {
			message: body,
		});

		return this.beamsClient.publishToInterests([`user-${userId}`], {
			web: {
				notification: {
					title,
					body,
					// deep_link: 'https://your-app.com/notifications',
				},
			},
		});
	}
	async sendNotifications(userIds: number[], title: string, body: string) {
		if (userIds.length === 0) return;
		for (const id of userIds) {
			await this.pusher.trigger(`user-${id}`, 'my-event', {
				message: body,
			});
		}
		const interests = userIds.map((id) => `user-${id}`);
		try {
			const data = await this.beamsClient.publishToInterests(interests, {
				web: {
					notification: {
						title,
						body,
						// deep_link: 'https://your-app.com/chat',
					},
				},
			});
			return data;
		} catch (error) {
			console.error('Pusher notification error:', error);
		}
	}
}
