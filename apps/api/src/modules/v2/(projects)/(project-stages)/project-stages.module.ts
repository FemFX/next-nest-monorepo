import { Module } from '@nestjs/common';
import { ProjectStageChecklistItemsController } from './project-stage-checklist-items';

@Module({
	controllers: [ProjectStageChecklistItemsController],
})
export class ProjectStagesModule {}
