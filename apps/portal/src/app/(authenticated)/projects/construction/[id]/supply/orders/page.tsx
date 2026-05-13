import { SupplyOrdersDataTable } from '@/app-configuration/data-tables/supply-orders';
import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
import { CreateProjectSupplyOrderButton } from '@/app/(authenticated)/projects/construction/[id]/supply/_components/create-project-supply-order-button';
import { ProjectSupplyLayout } from '../_components/project-supply-layout';

type Params = Promise<{ id: string }>;

export default async function ProjectSupplyOrdersPage({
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
						right: <CreateProjectSupplyOrderButton projectId={projectId} />,
					}}
					selectedTab="supply"
					projectId={projectId}
					pathname={`/projects/construction/${projectId}/supply/orders`}
				/>
			}
		>
			<SupplyOrdersDataTable projectId={projectId} />
		</ProjectSupplyLayout>
	);
}
