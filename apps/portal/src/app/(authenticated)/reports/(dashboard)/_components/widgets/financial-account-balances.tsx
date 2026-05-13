import { cn } from '@manage-easy/cn';
import { BaseWidget } from './base/base';
import { FinancialAccountBalancesWidgetChart } from './financial-account-balances-inner';

export function FinancialAccountBalancesWidget({
	className,
}: { className?: string }) {
	return (
		<BaseWidget
			className={cn('h-[512px]', className)}
			title="Динамика остатков на счетах"
		>
			<FinancialAccountBalancesWidgetChart />
		</BaseWidget>
	);
}
