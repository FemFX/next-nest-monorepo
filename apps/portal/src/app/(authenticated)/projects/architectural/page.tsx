import type { Metadata } from 'next';

import { CreateArchitecturalProjectButton } from '@/app-configuration/create-buttons/create-architectural-project-button';
import { ArchitecturalProjectsTable } from '@/app-configuration/data-tables/architectural-projects';
import { ArchitecturalProjectsKanban } from '@/app/(authenticated)/projects/architectural/_components/kanban';
import { Layout } from '@/components/layout';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';

export const metadata: Metadata = {
	title: 'Проекты - проектирование',
};

export default function ArchitecturalProjectsPage() {
	return (
		<Layout
			navBar={{
				title: 'Проекты - проектирование',
				top: {
					viewSwitcher: ['kanban', 'table'],
					right: <CreateArchitecturalProjectButton />,
					search: true,
				},
			}}
		>
			<ViewSwitcherPanel
				id="kanban"
				views={['kanban', 'table']}
				className="overflow-hidden"
			>
				<ArchitecturalProjectsKanban />
			</ViewSwitcherPanel>
			<ViewSwitcherPanel id="table" views={['kanban', 'table']}>
				<ArchitecturalProjectsTable />
			</ViewSwitcherPanel>
		</Layout>
	);
}
