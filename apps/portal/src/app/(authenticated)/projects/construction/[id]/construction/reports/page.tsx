import { ProjectConstructionReportsPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionReportsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <ProjectConstructionReportsPageInner projectId={projectId} />;
}
