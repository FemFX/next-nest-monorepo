import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { projectsService } from '@manage-easy/sdk/axios';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { SpecificationExportButton } from './_components/export-button';
import { SpecificationImportButton } from './_components/import-button';
import { ProjectSpecificationInnerPage } from './_components/inner';

export const generateMetadata = generateProjectMetadata('Техническое задание');

type Params = Promise<{ id: string }>;

export default async function ProjectSpecificationPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const { data: project } = await projectsService.getProject(projectId);

	return (
		<>
			<ProjectNavBar
				selectedTab="specification"
				projectId={projectId}
				pathname={`/projects/construction/${projectId}/specification`}
				top={{
					right: (
						<>
							{project.status === ProjectStatus.Draft && (
								<SpecificationImportButton projectId={projectId} />
							)}
							<SpecificationExportButton projectId={projectId} />
						</>
					),
				}}
			/>
			<div className="flex h-full flex-col gap-[12px] overflow-hidden rounded-[12px] bg-white px-[24px] py-[20px]">
				<ProjectSpecificationInnerPage projectId={projectId} />
			</div>
		</>
	);
}
