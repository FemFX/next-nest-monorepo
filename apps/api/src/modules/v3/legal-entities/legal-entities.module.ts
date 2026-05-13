import { Module } from '@nestjs/common';
import { CompanyLegalEntitiesController } from './legal-entities.controller';

@Module({
	controllers: [CompanyLegalEntitiesController],
})
export class CompanyLegalEntitiesModule {}
