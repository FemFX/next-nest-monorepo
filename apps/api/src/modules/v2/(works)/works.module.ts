import { Module } from '@nestjs/common';
import { WorkResourcesController } from './work-resources';
import { WorkSubcontractorsController } from './work-subcontractors';
import { WorksController } from './works';

@Module({
	controllers: [
		WorkResourcesController,
		WorkSubcontractorsController,
		WorksController,
	],
})
export class WorksModule {}
