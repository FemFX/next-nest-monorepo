import { Module } from '@nestjs/common';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { DocumentTemplatesModule } from '../../v3/document-templates';
import { ArchitecturalProjectMembersController } from './architectural-project-members';
import { ArchitecturalProjectController } from './architectural-projects/architectural-project.controller';
import { ArchitecturalProjectsService } from './architectural-projects/architectural-project.service';

@Module({
	imports: [DocumentTemplatesModule, TelegramNotificationsModule],
	controllers: [
		ArchitecturalProjectController,
		ArchitecturalProjectMembersController,
	],
	providers: [ArchitecturalProjectsService],
})
export class ArchitecturalProjectModule {}
