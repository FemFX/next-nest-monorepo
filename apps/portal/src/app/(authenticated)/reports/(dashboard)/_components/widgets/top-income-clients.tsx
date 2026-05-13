import { SimpleNumberWidget } from './base/simple-number';
import { TopIncomeClientsWidgetChart } from './top-income-clients-inner';

export function TopIncomeClientsWidget({ className }: { className?: string }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Топ клиентов по доходам"
			subtitle="Все время, Все организации"
		>
			<TopIncomeClientsWidgetChart />
		</SimpleNumberWidget>
	);
}
