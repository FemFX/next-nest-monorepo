import { ProjectNavBar } from '@/app/(authenticated)/projects/construction/[id]/_components/project-nav-bar';
// import { DeliveryPlanSchedule } from '@/app/(authenticated)/projects/construction/[id]/supply/(dashboard)/_components/delivery-plan-schedule';
// import { ResourceTypes } from '@/app/(authenticated)/projects/construction/[id]/supply/(dashboard)/_components/resource-types';
import { ProjectSupplyLayout } from '@/app/(authenticated)/projects/construction/[id]/supply/_components/project-supply-layout';
import { routes } from '@/lib/routes';
// import { BaseWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/base/base';
// import { DeliveryCalendar } from '@/app/(authenticated)/supply/_components/calendar';
import { ScrollArea } from '@manage-easy/ui';
import { generateProjectMetadata } from '../../_utils/generate-metadata';
import { LatestSupplyRequestsTable } from '../_components/latest-supply-requests-table';
import { MenuSelect } from '../_components/menu-select';
import { SupplyRequestsChart } from '../_components/supply-requests-chart';

export const generateMetadata = generateProjectMetadata('Снабжение');

type Params = Promise<{ id: string }>;

export default async function ProjectSupplyDashboardPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<ProjectSupplyLayout
			projectId={projectId}
			navbar={
				<ProjectNavBar
					selectedTab="supply"
					projectId={projectId}
					pathname={routes.constructionProjectSupply(projectId)}
					top={{
						left: <MenuSelect projectId={projectId} />,
					}}
				/>
			}
		>
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[16px]">
					{/* <BaseWidget title="Календарь поставок" className="h-full">
						<DeliveryCalendar projectId={projectId} />
					</BaseWidget> */}
					{/* <BaseWidget title="График плана поставки" className="h-[350px]">
						<div className="py-[16px]">
							<DeliveryPlanSchedule projectId={projectId} />
						</div>
					</BaseWidget> */}
					<SupplyRequestsChart projectId={projectId} />
					<LatestSupplyRequestsTable projectId={projectId} />
					{/* <BaseWidget
						title="В доставке/Доставлено/Всего по типам ресурсов"
						className="h-[350px]"
					>
						<ResourceTypes projectId={projectId} />
					</BaseWidget> */}
				</div>
			</ScrollArea>
		</ProjectSupplyLayout>
	);
}
