import { TaskableEntity } from '@manage-easy/sdk/types';
import { ScrollArea, ScrollBar } from '@manage-easy/ui';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ProjectDashboardNotPrepareView } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/views/not-prepare';
import { ProjectDashboardPrepareView } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/views/prepare';
import { WithProjectStatus } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/with-project-status';
import { routes } from '@/lib/routes';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

type Params = Promise<{ id: string }>;

export const generateMetadata = generateProjectMetadata();

export default async function ProjectDashboardPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProject(id);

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
				}}
				selectedTab=""
				projectId={projectId}
				pathname={pathname}
			/>
			<ScrollArea className="size-full mb-[-24px] sm:pr-[12px]">
				<div className="grid w-full gap-[32px] pb-[24px] md:grid-cols-6">
					<WithProjectStatus projectId={projectId} draft={true}>
						<ProjectDashboardPrepareView projectId={projectId} />
					</WithProjectStatus>
					<WithProjectStatus projectId={projectId} draft={false}>
						<ProjectDashboardNotPrepareView projectId={projectId} />
					</WithProjectStatus>
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
		</>
	);
}
