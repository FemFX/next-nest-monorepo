import { Module } from '@nestjs/common';
import { ProjectStagesModule } from './(project-stages)';
import { ProjectTeamModule } from './(project-team)';
import { ProjectWorksModule } from './(project-works)';
import { ProjectIssuesModule } from './project-issues';
import { ProjectLabelsController } from './project-labels';

@Module({
	controllers: [ProjectLabelsController],
	imports: [
		ProjectStagesModule,
		ProjectTeamModule,
		ProjectWorksModule,
		ProjectIssuesModule,
	],
})
export class ProjectsModule {}
