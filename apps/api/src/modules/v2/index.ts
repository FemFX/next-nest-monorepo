import { Module } from '@nestjs/common';
import { ContactsModule } from './(contacts)';
import { CounterpartiesModule } from './(counterparties)';
import { FinancesModule } from './(finances)/finances.module';
import { ProjectsModule } from './(projects)';
import { ResourcesModule } from './(resources)';
import { StagesModule } from './(stages)';
import { StorageModule } from './(storage)';
import { TasksModule } from './(tasks)';
import { WorksModule } from './(works)';
import { CommentsModule } from './comments';
import { SettingsModule } from './settings';

@Module({
	imports: [
		ContactsModule,
		CounterpartiesModule,
		FinancesModule,
		ProjectsModule,
		ResourcesModule,
		StagesModule,
		StorageModule,
		TasksModule,
		WorksModule,
		CommentsModule,
		SettingsModule,
	],
})
export class V2Module {}
