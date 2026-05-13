import { SimpleNumberWidget } from './base/simple-number';
import {
	ProfitabilityWidgetChart,
	ProfitabilityWidgetValue,
} from './profitability-inner';

export function ProfitabilityWidget({ className }: { className?: string }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Рентабельность"
			subtitle="Текущий месяц, Все организации"
			value={<ProfitabilityWidgetValue />}
		>
			<ProfitabilityWidgetChart />
		</SimpleNumberWidget>
	);
}
