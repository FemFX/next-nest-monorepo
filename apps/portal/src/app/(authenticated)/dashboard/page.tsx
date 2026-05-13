import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { CreateProjectButton } from '@/app-configuration/create-buttons/create-project-button';
import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ProjectReportsWidget } from '@/app-configuration/widgets/project-reports-widget';
import { ProjectsPipelineWidget } from '@/app-configuration/widgets/projects-pipeline-widget';
import { ProjectsWidget } from '@/app-configuration/widgets/projects-widget';
import { TasksWidget } from '@/app-configuration/widgets/tasks-widget';
import { ProjectStatusesWidget } from '@/app/(authenticated)/dashboard/_components/project-statuses-chart';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';

export const metadata: Metadata = {
	title: 'Обзор',
};

export default function DashboardPage() {
	return (
		<>
			<HeaderNavBar
				title="Обзор"
				top={{
					right: (
						<>
							<CreateTaskButton />
							<CreateProjectButton />
						</>
					),
				}}
			/>
			<ScrollArea className="h-full">
				<div className="grid gap-[32px] md:grid-cols-6">
					<div className="overflow-hidden md:col-span-2">
						<ProjectStatusesWidget />
					</div>
					<div className="overflow-hidden md:col-span-2">
						<ProjectsWidget />
					</div>
					<div className="overflow-hidden md:col-span-2">
						<TasksWidget />
					</div>
					<div className="size-full md:col-span-6">
						<ProjectsPipelineWidget />
					</div>
					<div className="size-full md:col-span-6">
						<ProjectReportsWidget />
					</div>
				</div>
			</ScrollArea>
		</>
	);
}
