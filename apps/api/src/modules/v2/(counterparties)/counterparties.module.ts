import { Module } from '@nestjs/common';
import { CounterpartiesController } from './counterparties';
import { CounterpartyContactsController } from './counterparty-contacts';

@Module({
	controllers: [CounterpartiesController, CounterpartyContactsController],
})
export class CounterpartiesModule {}
