import { SimpleNumberWidget } from './base/simple-number';
import { ProfitWidgetChart, ProfitWidgetValue } from './profit-inner';

export function ProfitWidget({ className }: { className?: string }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Прибыль"
			value={<ProfitWidgetValue />}
			subtitle="Текущий месяц, Все организации"
		>
			<ProfitWidgetChart />
		</SimpleNumberWidget>
	);
}
