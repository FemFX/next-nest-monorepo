import { cn } from '@manage-easy/cn';
import { BaseWidget } from '../../reports/(dashboard)/_components/widgets/base/base';
import { ProjectStatusesWidgetChart } from './project-statuses-chart-inner';

export function ProjectStatusesWidget({ className }: { className?: string }) {
	return (
		<BaseWidget
			className={cn('h-full!', className)}
			title="Статус выполнения проектов"
		>
			<ProjectStatusesWidgetChart />
		</BaseWidget>
	);
}
