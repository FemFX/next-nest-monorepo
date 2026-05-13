import { TasksDataTable } from '@/app-configuration/data-tables/tasks';
import { routes } from '@/lib/routes';
import { TaskableEntity } from '@manage-easy/sdk/types';

type Params = Promise<{ id: string }>;

export default async function ProjectTasksDataTableView({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<TasksDataTable
			link={(id) => routes.architecturalProjectTask(projectId, id)}
			entity={{
				entityId: projectId,
				entityType: TaskableEntity.ArchitecturalProject,
			}}
		/>
	);
}
