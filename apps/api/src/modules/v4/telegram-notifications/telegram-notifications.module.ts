import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { NotificationConsumer } from './telegram-notification.consumer';
import { TelegramNotificationsController } from './telegram-notifications.controller';
import { TelegramNotificationsService } from './telegram-notifications.service';
// import { HttpModule } from '@nestjs/axios';

@Module({
	imports: [
		BullModule.registerQueue({
			name: 'notifications',
			redis: {
				host: process.env.REDIS_HOST,
				port: Number(process.env.REDIS_PORT),
			},
		}),
	],
	controllers: [TelegramNotificationsController],
	providers: [TelegramNotificationsService, NotificationConsumer],
	exports: [BullModule, TelegramNotificationsService],
})
export class TelegramNotificationsModule {}
