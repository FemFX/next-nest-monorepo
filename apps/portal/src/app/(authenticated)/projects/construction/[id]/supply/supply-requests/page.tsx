import { CreateSupplyRequestButton } from '@/app-configuration/create-buttons/create-supply-request-button';
import { SupplyRequestsDataTable } from '@/app-configuration/data-tables/supply-requests';
import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { routes } from '@/lib/routes';
import { MenuSelect } from '../_components/menu-select';
import { ProjectSupplyLayout } from '../_components/project-supply-layout';

type Params = Promise<{ id: string }>;

export default async function ProjectSupplyRequestsPage({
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
					top={{
						right: <CreateSupplyRequestButton projectId={projectId} />,

						left: <MenuSelect projectId={projectId} />,
					}}
					selectedTab="supply"
					projectId={projectId}
					pathname={routes.constructionProjectSupplySupplyRequests(projectId)}
				/>
			}
		>
			<div className="size-full flex flex-col overflow-hidden rounded-[12px] bg-white">
				{/* <div className="w-fit p-3">
				<ProjectEstimateSearch />
			</div> */}
				<SupplyRequestsDataTable projectId={projectId} />
			</div>
		</ProjectSupplyLayout>
	);
}
