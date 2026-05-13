import { Module } from '@nestjs/common';
import { UnitMeasuresController } from './unit-measures.controller';

@Module({
	controllers: [UnitMeasuresController],
})
export class UnitMeasuresModule {}
