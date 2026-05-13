import { TaskableEntity } from '@manage-easy/sdk/types';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';

import { routes } from '@/lib/routes';
import React from 'react';
import { ArchitecturalProjectNavBar } from '../../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Задачи');

type Params = Promise<{ id: string }>;

export default async function ProjectTasksLayout({
	params,
	kanban,
	table,
}: { params: Params; kanban: React.ReactNode; table: React.ReactNode }) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.architecturalProjectTasks(projectId);

	return (
		<>
			<ArchitecturalProjectNavBar
				top={{
					right: (
						<CreateTaskButton
							entity={{
								entityId: projectId,
								entityType: TaskableEntity.ArchitecturalProject,
							}}
						/>
					),
					viewSwitcher: ['kanban', 'table'],
				}}
				selectedTab="tasks"
				architecturalProjectId={projectId}
				pathname={pathname}
			/>
			<ViewSwitcherPanel id="table" views={['kanban', 'table']}>
				{table}
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="kanban"
				views={['kanban', 'table']}
				className="overflow-hidden"
			>
				{kanban}
			</ViewSwitcherPanel>
		</>
	);
}
