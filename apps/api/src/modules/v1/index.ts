import { Module } from '@nestjs/common';
import { ArchitecturalProjectModule } from './architectural-projects';
import { AuthModule } from './auth';
import { PolymorphicModule } from './polymorphic';
import { ProfileModule } from './profile';
import { ProjectsModule } from './projects';
import { SupplyModule } from './supply';
import { TasksModule } from './tasks';

@Module({
	imports: [
		AuthModule,
		ProfileModule,
		TasksModule,
		ProjectsModule,
		ArchitecturalProjectModule,
		PolymorphicModule,
		SupplyModule,
	],
})
export class V1Module {}
