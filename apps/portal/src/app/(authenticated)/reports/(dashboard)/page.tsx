import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { BalanceWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/balance';
import { IncomesWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/incomes';
import { OutcomesWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/outcomes';
import { ProfitWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/profit';
import { ProfitabilityWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/profitability';

import './styles.scss';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { FinancialAccountBalancesWidget } from './_components/widgets/financial-account-balances';
import { TopIncomeClientsWidget } from './_components/widgets/top-income-clients';
import { TopOutcomeClientsWidget } from './_components/widgets/top-outcome-clients';

export const metadata: Metadata = {
	title: 'Финансовая аналитика',
};

export default function FinancesDashboardPage() {
	return (
		<>
			<HeaderNavBar title="Финансовая аналитика" />
			<ScrollArea className="h-full">
				<div className="grid gap-[32px] md:grid-cols-6">
					<BalanceWidget className="md:col-span-2" />
					<IncomesWidget className="md:col-span-2" />
					<OutcomesWidget className="md:col-span-2" />

					<FinancialAccountBalancesWidget className="md:col-span-4 md:row-span-2" />

					<ProfitWidget className="md:col-span-2" />
					<ProfitabilityWidget className="md:col-span-2" />

					{/*<div className="md:col-span-3 md:row-span-2">Списания</div>*/}
					{/*<div className="md:col-span-3 md:row-span-2">Поступления</div>*/}
					<TopIncomeClientsWidget className="md:col-span-3 md:row-span-2" />
					<TopOutcomeClientsWidget className="md:col-span-3 md:row-span-2" />

					{/*<div className="md:col-span-2 md:row-span-2">План поступлений</div>*/}
					{/*<div className="md:col-span-2 md:row-span-2">План списаний</div>*/}
					{/*<div className="md:col-span-2 md:row-span-2">План выручки</div>*/}
					{/*<div className="md:col-span-2 md:row-span-2">План расходов</div>*/}
				</div>
			</ScrollArea>
		</>
	);
}
