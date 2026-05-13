import { SimpleNumberWidget } from './base/simple-number';
import { OutcomesWidgetChart, OutcomesWidgetTotal } from './outcomes-inner';

export function OutcomesWidget({
	className,
	projectId,
}: { className?: string; projectId?: number }) {
	return (
		<SimpleNumberWidget
			className={className}
			title="Расходы"
			value={<OutcomesWidgetTotal projectId={projectId} />}
			subtitle="Текущий месяц, Все организации"
		>
			<OutcomesWidgetChart projectId={projectId} />
		</SimpleNumberWidget>
	);
}
