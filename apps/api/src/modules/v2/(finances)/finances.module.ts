import { Module } from '@nestjs/common';
import { FinancesWidgetsController } from './dashboard';

@Module({
	controllers: [FinancesWidgetsController],
})
export class FinancesModule {}
