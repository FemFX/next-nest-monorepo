import { Module } from '@nestjs/common';
import { PusherModule } from 'src/modules/v4/pusher/pusher.module';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { TaskEntitiesController } from './task-entities';
import { TaskMembersController } from './task-members';
import { TasksController } from './tasks';

@Module({
	imports: [PusherModule, TelegramNotificationsModule],
	controllers: [TasksController, TaskMembersController, TaskEntitiesController],
})
export class TasksModule {}
