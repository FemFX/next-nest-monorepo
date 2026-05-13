import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import React from 'react';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('ГПР');

type Params = Promise<{ id: string }>;

export default async function ProjectWorkScheduleLayout({
	params,
	gantt,
	table,
}: {
	params: Params;
	gantt: React.ReactNode;
	table: React.ReactNode;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = `/projects/construction/${projectId}/work-schedule`;
	return (
		<>
			<ProjectNavBar
				top={{ viewSwitcher: ['gantt', 'table'] }}
				selectedTab="work-schedule"
				projectId={projectId}
				pathname={pathname}
			/>
			<ViewSwitcherPanel id="gantt" views={['gantt', 'table']}>
				{gantt}
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="table"
				views={['gantt', 'table']}
				className="overflow-hidden flex flex-col"
			>
				{table}
			</ViewSwitcherPanel>
		</>
	);
}
