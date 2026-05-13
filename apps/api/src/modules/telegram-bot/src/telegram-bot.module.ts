import { Module } from '@nestjs/common';
import { SessionsModule } from '../../v1/auth/sessions/sessions.module';
import { TasksModule } from '../../v1/tasks';
import { RandomNumberScene } from './scenes/random-number.scene';
import { TelegramBotUpdate } from './telegram-bot.update';
import { CreateTaskWizard } from './wizard/create-task.wizard';
import { GreeterWizard } from './wizard/greeter.wizard';

@Module({
	imports: [SessionsModule, TasksModule],
	providers: [
		TelegramBotUpdate,
		RandomNumberScene,
		GreeterWizard,
		CreateTaskWizard,
	],
})
export class TelegramBotModule {}
