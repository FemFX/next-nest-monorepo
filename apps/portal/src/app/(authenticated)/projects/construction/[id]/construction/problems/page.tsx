import { ProjectProblemsInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionDirectivesPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <ProjectProblemsInnerPage projectId={projectId} />;
}
