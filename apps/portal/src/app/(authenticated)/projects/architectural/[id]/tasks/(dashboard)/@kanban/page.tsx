import { ProjectTasksKanbanViewInner } from './_inner';

type Params = Promise<{ id: string }>;

export default async function ProjectTasksKanbanView({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);

	return <ProjectTasksKanbanViewInner projectId={projectId} />;
}
