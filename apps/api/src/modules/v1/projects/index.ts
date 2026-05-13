import { Module } from '@nestjs/common';
import { PusherModule } from 'src/modules/v4/pusher/pusher.module';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { DocumentTemplatesModule } from '../../v3/document-templates';
import { ProjectAgreementsOnSpecificationLinesModule } from './project-agreements-on-specification-lines';
import { ProjectAgreementsModule } from './project-agreements/project-agreements.module';
import { ProjectDocumentationFilesController } from './project-documentation-files';
import { ProjectMediaController } from './project-media-files';
import { ProjectReportsController } from './project-reports';
import { ProjectResourcesController } from './project-resources';
import { ProjectSpecificationLinesModule } from './project-specification-lines';
import { ProjectSpecificationSectionsModule } from './project-specification-sections';
import { ProjectStagesController } from './project-stages';
import { ProjectWorksController } from './project-works';
import { GanttController } from './projects-gantt/gantt.controller';
import { ProjectsController } from './projects/projects.controller';

@Module({
	imports: [
		DocumentTemplatesModule,
		ProjectAgreementsModule,
		ProjectSpecificationLinesModule,
		ProjectAgreementsOnSpecificationLinesModule,
		ProjectSpecificationSectionsModule,
		PusherModule,
		TelegramNotificationsModule,
	],
	controllers: [
		ProjectsController,
		GanttController,
		ProjectMediaController,
		ProjectReportsController,
		ProjectStagesController,
		ProjectWorksController,
		ProjectResourcesController,
		ProjectDocumentationFilesController,
	],
})
export class ProjectsModule {}
