import { Module } from '@nestjs/common';
import { FinancesV3Module } from './(finances)/finances.module';
import { DocumentTemplatesModule } from './document-templates';
import { CompanyLegalEntitiesModule } from './legal-entities';
import { ServicesModule } from './services';
import { UnitMeasuresModule } from './unit-measures';
import { UsersModule } from './users';

@Module({
	imports: [
		UnitMeasuresModule,
		UsersModule,
		CompanyLegalEntitiesModule,
		FinancesV3Module,
		DocumentTemplatesModule,
		ServicesModule,
	],
})
export class V3Module {}
