import { Module } from '@nestjs/common';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { ProjectContactsController } from './project-contacts';
import { ProjectMembersController } from './project-members';

@Module({
	imports: [TelegramNotificationsModule],
	controllers: [ProjectContactsController, ProjectMembersController],
})
export class ProjectTeamModule {}
