import { Module } from '@nestjs/common';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { ProjectIssuesController } from './project-issues.controller';

@Module({
	imports: [TelegramNotificationsModule],
	controllers: [ProjectIssuesController],
})
export class ProjectIssuesModule {}
