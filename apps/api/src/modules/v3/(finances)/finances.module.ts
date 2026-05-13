import { Module } from '@nestjs/common';
import { CashFlowsController } from './cash-flows';
import { FinancialAccountsController } from './financial-accounts';
import { FinancialArticlesController } from './financial-articles';
import { PaymentStagesController } from './payment-stages';
import { PlanPaymentsController } from './plan-payments';
import { TransactionsController } from './transactions';

@Module({
	controllers: [
		PlanPaymentsController,
		CashFlowsController,
		TransactionsController,
		FinancialAccountsController,
		FinancialArticlesController,
		PaymentStagesController,
	],
})
export class FinancesV3Module {}
