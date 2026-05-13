import { createHmac } from 'node:crypto';
import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import 'dotenv/config';

@Injectable()
export class TelegramNotificationsService {
	constructor(@InjectQueue('notifications') private notificationQueue: Queue) {}

	async queuePushNotification(
		telegramChatId: number | string,
		message: string,
		markup?: object,
	) {
		await this.notificationQueue.add(
			'send-telegram',
			{
				telegramChatId,
				message,
				markup,
			},
			{
				attempts: 3,
				backoff: 5000,
				removeOnComplete: true,
			},
		);
	}

	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	private generateSignature(body: any, secret: string): string {
		const rawBody = JSON.stringify(body);
		return createHmac('sha256', secret).update(rawBody).digest('hex');
	}

	async sendPushNotification(
		telegramChatId: number | string,
		message: string,
		markup?: object,
	) {
		const url = process.env.TELEGRAM_NOTIFICATIONS_URL ?? '';
		const payload = { telegramChatId, message, markup };

		const secret = process.env.TELEGRAM_NOTIFICATIONS_SECRET ?? '';
		const signature = this.generateSignature(payload, secret);

		const response = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-signature': signature,
			},
			body: JSON.stringify(payload),
		});

		if (!response.ok) {
			throw new Error('Failed to send notification');
		}

		return await response.json();
	}
}
