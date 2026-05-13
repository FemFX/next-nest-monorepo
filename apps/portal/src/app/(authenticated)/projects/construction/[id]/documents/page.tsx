import { ProjectContractInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export default async function ProjectContractPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return <ProjectContractInnerPage projectId={projectId} />;
}
