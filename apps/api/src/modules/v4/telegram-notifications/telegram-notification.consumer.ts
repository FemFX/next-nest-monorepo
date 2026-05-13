import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { TelegramNotificationsService } from './telegram-notifications.service';

@Processor('notifications')
export class NotificationConsumer {
	constructor(private telegramService: TelegramNotificationsService) {}

	@Process('send-telegram')
	async handleNotification(
		job: Job<{
			telegramChatId: string | number;
			message: string;
			markup?: object;
		}>,
	) {
		try {
			await this.telegramService.sendPushNotification(
				job.data.telegramChatId,
				job.data.message,
				job.data.markup,
			);
		} catch (error) {
			console.error('Notification failed after retries:', error);
			throw error;
		}
	}
}
