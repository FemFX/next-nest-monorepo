import { Module } from '@nestjs/common';
import { ProjectSpecificationSectionsController } from './controller';

@Module({
	controllers: [ProjectSpecificationSectionsController],
})
export class ProjectSpecificationSectionsModule {}
