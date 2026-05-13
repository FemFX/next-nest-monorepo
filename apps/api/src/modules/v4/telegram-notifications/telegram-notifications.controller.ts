import { Body, Controller, Post } from '@nestjs/common';
import { Public } from 'src/modules/v1/auth/auth/decorators/public.decorator';
import { TelegramNotificationsService } from './telegram-notifications.service';

@Public()
@Controller('telegram-notifications')
export class TelegramNotificationsController {
	constructor(
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@Post('push')
	async sendPush(
		@Body() body: {
			telegramChatId: number | string;
			message: string;
			markup?: object;
		},
	) {
		const { telegramChatId, message, markup } = body;
		try {
			const result = await this.notificationService.queuePushNotification(
				telegramChatId,
				message,
				markup,
			);
			return { status: 'success', result };
			// biome-ignore lint/suspicious/noExplicitAny: <explanation>
		} catch (error: any) {
			return { status: 'error', message: error.message };
		}
	}
}
