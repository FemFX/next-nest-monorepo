import { ProjectConstructionMediaFilesPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionMediaFilesPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	return <ProjectConstructionMediaFilesPageInner projectId={projectId} />;
}
