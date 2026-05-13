import { Module } from '@nestjs/common';
import { ResourceSuppliersController } from './resource-suppliers';
import { ResourcesController } from './resources';

@Module({
	controllers: [ResourceSuppliersController, ResourcesController],
})
export class ResourcesModule {}
