import { ProjectWorkScheduleGanttViewInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectWorkScheduleGanttView({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <ProjectWorkScheduleGanttViewInner projectId={projectId} />;
}
