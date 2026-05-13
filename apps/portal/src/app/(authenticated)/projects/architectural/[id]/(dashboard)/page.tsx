import { TaskableEntity } from '@manage-easy/sdk/types';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { AboutArchitecturalProjectWidget } from '@/app/(authenticated)/projects/architectural/[id]/(dashboard)/_components/about-project';
import { routes } from '@/lib/routes';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata();

type Params = Promise<{ id: string }>;

export default async function ProjectDashboardPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProject(architecturalProjectId);

	return (
		<>
			<ArchitecturalProjectNavBar
				top={{
					right: (
						<CreateTaskButton
							entity={{
								entityId: architecturalProjectId,
								entityType: TaskableEntity.ArchitecturalProject,
							}}
						/>
					),
				}}
				selectedTab=""
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
			/>

			<AboutArchitecturalProjectWidget
				architecturalProjectId={architecturalProjectId}
				fullHeight
			/>
		</>
	);
}
