import type { Metadata } from 'next';

import { CreateProjectButton } from '@/app-configuration/create-buttons/create-project-button';
import { ProjectsDataTable } from '@/app-configuration/data-tables/projects';
import { ProjectsMap } from '@/app-configuration/maps/projects';
import { ProjectsKanban } from '@/app/(authenticated)/projects/construction/_components/kanban';
import { Layout } from '@/components/layout';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar/view-switcher/view-switcher';

export const metadata: Metadata = {
	title: 'Строительные объекты',
};

export default function ProjectsPage() {
	return (
		<Layout
			navBar={{
				title: 'Строительные объекты',
				top: {
					viewSwitcher: ['kanban', 'map', 'table'],
					right: <CreateProjectButton />,
					search: true,
				},
			}}
		>
			<ViewSwitcherPanel
				className="overflow-hidden"
				id="kanban"
				views={['kanban', 'map', 'table']}
			>
				<ProjectsKanban />
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="table"
				views={['kanban', 'map', 'table']}
				className="relative flex size-full rounded-[8px] bg-white"
			>
				<ProjectsDataTable />
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="map"
				views={['kanban', 'map', 'table']}
				className="relative flex size-full rounded-[8px] bg-white"
			>
				<ProjectsMap />
			</ViewSwitcherPanel>
		</Layout>
	);
}
