import { cn } from '@manage-easy/cn';
import { BalanceWidgetTotal } from './balance-inner';
import { SimpleNumberWidget } from './base/simple-number';

export function BalanceWidget({ className }: { className?: string }) {
	return (
		<SimpleNumberWidget
			contrast
			className={cn(
				'bg-cover bg-[url(/images/balance-background.jpg)]',
				className,
			)}
			title="Баланс"
			value={<BalanceWidgetTotal />}
			subtitle="Все счета"
		/>
	);
}
