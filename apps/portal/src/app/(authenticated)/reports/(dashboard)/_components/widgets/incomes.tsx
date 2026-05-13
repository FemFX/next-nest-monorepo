import { SimpleNumberWidget } from './base/simple-number';
import { IncomesWidgetChart, IncomesWidgetTotal } from './incomes-inner';

export function IncomesWidget({
	className,
	projectId,
}: { className?: string; projectId?: number }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Поступления"
			value={<IncomesWidgetTotal projectId={projectId} />}
			subtitle="Текущий месяц, Все организации"
		>
			<IncomesWidgetChart projectId={projectId} />
		</SimpleNumberWidget>
	);
}
