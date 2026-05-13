import { TaskableEntity } from '@manage-easy/sdk/types';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';

import { TasksDataTable } from '@/app-configuration/data-tables/tasks';
import { routes } from '@/lib/routes';
import { ProjectNavBar } from '../../_components/project-nav-bar';
import { generateProjectMetadata } from '../../_utils/generate-metadata';
import { ProjectTasksKanbanViewInner } from './_components/_inner';

export const generateMetadata = generateProjectMetadata('Задачи');

type Params = Promise<{ id: string }>;

export default async function ProjectTasks({ params }: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<>
			<ProjectNavBar
				top={{
					right: (
						<CreateTaskButton
							entity={{
								entityId: projectId,
								entityType: TaskableEntity.Project,
							}}
						/>
					),
					viewSwitcher: ['kanban', 'table'],
				}}
				selectedTab="tasks"
				projectId={projectId}
				pathname={routes.constructionProjectTasks(projectId)}
			/>
			<ViewSwitcherPanel id="table" views={['kanban', 'table']}>
				<TasksDataTable
					link={(id) => routes.constructionProjectTask(projectId, id)}
					entity={{ entityId: projectId, entityType: TaskableEntity.Project }}
				/>
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="kanban"
				views={['kanban', 'table']}
				className="overflow-hidden"
			>
				<ProjectTasksKanbanViewInner projectId={projectId} />
			</ViewSwitcherPanel>
		</>
	);
}
