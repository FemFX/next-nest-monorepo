import type { Metadata } from 'next';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { TasksDataTable } from '@/app-configuration/data-tables/tasks';
import { TasksProvider } from '@/app/(authenticated)/tasks/_components/provider';
import { Layout } from '@/components/layout';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar/view-switcher/view-switcher';
import { TasksDashboard } from './_components/dashboard/inner';
import { TasksKanban } from './_components/kanban';

export const metadata: Metadata = {
	title: 'Задачи',
};

export default async function TasksPage() {
	return (
		<Layout
			navBar={{
				title: 'Задачи',
				top: {
					viewSwitcher: ['dashboard', 'table', 'kanban'],
					right: <CreateTaskButton />,
					search: true,
				},
			}}
		>
			<TasksProvider isArchived>
				<ViewSwitcherPanel
					id="dashboard"
					views={['dashboard', 'table', 'kanban']}
					className="overflow-hidden"
				>
					<div className="flex size-full gap-[30px]">
						<TasksDashboard />
					</div>
				</ViewSwitcherPanel>
				<ViewSwitcherPanel id="table" views={['kanban', 'table']}>
					<TasksDataTable />
				</ViewSwitcherPanel>
				<ViewSwitcherPanel
					id="kanban"
					views={['dashboard', 'table', 'kanban']}
					className="overflow-hidden"
				>
					<TasksKanban />
				</ViewSwitcherPanel>
			</TasksProvider>
		</Layout>
	);
}
