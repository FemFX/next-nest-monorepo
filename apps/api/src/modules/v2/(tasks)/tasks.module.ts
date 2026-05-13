import { Module } from '@nestjs/common';
import { TaskChecklistItemsController } from './task-checklist-items';
import { TaskChecklistsController } from './task-checklists';
import { TaskLabelsController } from './task-labels';

@Module({
	controllers: [
		TaskChecklistItemsController,
		TaskChecklistsController,
		TaskLabelsController,
	],
})
export class TasksModule {}
