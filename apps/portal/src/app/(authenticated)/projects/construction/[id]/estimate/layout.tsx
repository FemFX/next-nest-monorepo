import { SynchronizeUnitPriceButton } from '@/app-configuration/buttons/synchronize-unit-price-button';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { routes } from '@/lib/routes';
import { projectsService } from '@manage-easy/sdk/axios';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Смета');

type Params = Promise<{ id: string }>;

export default async function ProjectEstimateLayout({
	params,
	estimate,
	table,
}: {
	params: Params;
	estimate: React.ReactNode;
	table: React.ReactNode;
}) {
	const { id } = await params;
	const projectId = Number(id);
	const pathname = routes.constructionProjectEstimate(id);
	const { data: project } = await projectsService.getProject(projectId);
	return (
		<>
			<ProjectNavBar
				selectedTab="estimate"
				projectId={projectId}
				pathname={pathname}
				top={{
					right:
						project.status === ProjectStatus.Draft ? (
							<SynchronizeUnitPriceButton projectId={projectId} />
						) : null,
					// viewSwitcher: ['estimate', 'table'],
				}}
			/>
			<ViewSwitcherPanel
				className="flex flex-col overflow-hidden"
				id="estimate"
				views={['estimate', 'table']}
			>
				{estimate}
			</ViewSwitcherPanel>
			{/* <ViewSwitcherPanel
				id="table"
				views={['estimate', 'table']}
				className="flex flex-col overflow-hidden"
			>
				{table}
			</ViewSwitcherPanel> */}
		</>
	);
}
