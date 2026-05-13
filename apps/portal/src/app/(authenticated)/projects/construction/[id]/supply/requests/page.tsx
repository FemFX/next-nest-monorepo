import { ResourceRequestsDataTable } from '@/app-configuration/data-tables/project-resource-requests';
import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { ProjectEstimateSearch } from '../../analytics/_components/search';
import { ProjectSupplyLayout } from '../_components/project-supply-layout';

type Params = Promise<{ id: string }>;

export default async function ProjectResourceRequestsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<ProjectSupplyLayout
			projectId={projectId}
			navbar={
				<ProjectNavBar
					// top={{
					// 	right: <CreateProjectResourceRequestButton projectId={projectId} />,
					// }}
					selectedTab="supply"
					projectId={projectId}
					pathname={`/projects/construction/${projectId}/supply/requests`}
				/>
			}
		>
			<div className="flex size-full flex-col overflow-hidden rounded-[12px] bg-white">
				<div className="w-fit p-3">
					<ProjectEstimateSearch />
				</div>
				<ResourceRequestsDataTable projectId={projectId} />
			</div>
		</ProjectSupplyLayout>
	);
}
