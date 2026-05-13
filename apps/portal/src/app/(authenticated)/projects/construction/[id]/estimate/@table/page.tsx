import { projectsService } from '@manage-easy/sdk/axios';
import { generateProjectMetadata } from '../../_utils/generate-metadata';
import { ProjectEstimateTablePageInner } from './_components/inner';

export const generateMetadata = generateProjectMetadata('Смета');

type Params = Promise<{ id: string }>;

export default async function ProjectEstimatePage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const { data: project } = await projectsService.getProject(projectId);

	return (
		<ProjectEstimateTablePageInner
			projectId={projectId}
			projectStatus={project.status}
		/>
	);
}
