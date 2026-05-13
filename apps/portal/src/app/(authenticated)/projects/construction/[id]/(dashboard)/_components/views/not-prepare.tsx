import { AboutProjectWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project';
import { ContractWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/contract-widget';
import { ProjectDescriptionWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/description-inner';
import { LocationWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/location-widget';
import { MembersWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/members-widget';
import { ProjectsPhotosWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/project-photos';
import { ProjectPipelineWidget } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/project-pipeline';
import { TaskChart } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/task-chart';
import { WorkChart } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/work-chart';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { ContactsWidget } from '../contacts-widget';

export function ProjectDashboardNotPrepareView({
	projectId,
}: { projectId: number }) {
	return (
		<>
			<AboutProjectWidget className="md:col-span-2" projectId={projectId} />
			<LocationWidget projectId={projectId} className="md:col-span-4" />

			<ProjectDescriptionWidget
				className="md:col-span-6"
				projectId={projectId}
			/>

			<ProjectsPhotosWidget projectId={projectId} className="md:col-span-6" />
			<ProjectPipelineWidget projectId={projectId} className="md:col-span-6" />

			<ContractWidget projectId={projectId} className="md:col-span-2" />
			<TaskChart
				className="md:col-span-2"
				entity={{ entityId: projectId, entityType: TaskableEntity.Project }}
			/>
			<WorkChart projectId={projectId} className="md:col-span-2" />

			{/*<EstimateChart projectId={projectId} className="md:col-span-2" />*/}
			{/*<FinanceChart projectId={projectId} className="md:col-span-2" />*/}
			{/*<ProjectPaymentsWidget projectId={projectId} className="md:col-span-2" />*/}

			<MembersWidget projectId={projectId} className="md:col-span-6" />
			{/*<div className="md:col-span-2">*/}
			{/*	<TasksWidget*/}
			{/*		entity={{*/}
			{/*			entityId: projectId,*/}
			{/*			entityType: TaskableEntity.Project,*/}
			{/*		}}*/}
			{/*	/>*/}
			{/*</div>*/}
			<ContactsWidget projectId={projectId} className="md:col-span-6" />
		</>
	);
}
