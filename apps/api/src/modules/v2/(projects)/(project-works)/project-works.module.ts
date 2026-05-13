import { Module } from '@nestjs/common';
import { ProjectWorkChecklistItemsController } from './project-work-checklist-items';

@Module({
	controllers: [ProjectWorkChecklistItemsController],
})
export class ProjectWorksModule {}
