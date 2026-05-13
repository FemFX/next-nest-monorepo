import { SimpleNumberWidget } from './base/simple-number';
import { TopOutcomeClientsWidgetChart } from './top-outcome-clients-inner';

export function TopOutcomeClientsWidget({ className }: { className?: string }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Топ клиентов по расходам"
			subtitle="Все время, Все организации"
		>
			<TopOutcomeClientsWidgetChart />
		</SimpleNumberWidget>
	);
}
