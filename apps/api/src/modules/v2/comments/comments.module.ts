import { Module } from '@nestjs/common';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { CommentsController } from './comments.controller';

@Module({
	imports: [TelegramNotificationsModule],
	controllers: [CommentsController],
})
export class CommentsModule {}
