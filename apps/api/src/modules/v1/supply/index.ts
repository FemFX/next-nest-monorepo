import { Module } from '@nestjs/common';
import { TelegramNotificationsModule } from 'src/modules/v4/telegram-notifications/telegram-notifications.module';
import { SupplyOrderItemsController } from './supply-order-items';
import { SupplyOrdersController } from './supply-orders';
import { SupplyRequestsController } from './supply-requests';
import { WorkActItemsController } from './work-act-items';
import { WorkActsController } from './work-acts';

@Module({
	imports: [TelegramNotificationsModule],
	controllers: [
		SupplyOrderItemsController,
		SupplyOrdersController,
		SupplyRequestsController,
		WorkActItemsController,
		WorkActsController,
	],
})
export class SupplyModule {}
