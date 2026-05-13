import { TasksWidget } from '@/app-configuration/widgets/tasks-widget';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { AboutProjectWidget } from '../about-project';
import { ContactsWidget } from '../contacts-widget';
import { ContractWidget } from '../contract-widget';
import { ProjectDescriptionWidget } from '../description-inner';
import { EstimateChart } from '../estimate-chart';
import { LocationWidget } from '../location-widget';
import { MembersWidget } from '../members-widget';
import { ProjectPaymentsWidget } from '../project-payments';
import { ProjectPipelineWidget } from '../project-pipeline';
import { TaskChart } from '../task-chart';

export function ProjectDashboardPrepareView({
	projectId,
}: { projectId: number }) {
	return (
		<>
			<AboutProjectWidget className="md:col-span-2" projectId={projectId} />
			<LocationWidget projectId={projectId} className="md:col-span-4" />

			<ProjectDescriptionWidget
				projectId={projectId}
				className="md:col-span-6"
			/>

			<ProjectPipelineWidget projectId={projectId} className="md:col-span-6" />

			<ContractWidget projectId={projectId} className="md:col-span-2" />
			<EstimateChart projectId={projectId} className="md:col-span-2" />
			<ProjectPaymentsWidget projectId={projectId} className="md:col-span-2" />

			<MembersWidget projectId={projectId} className="md:col-span-2" />
			<TaskChart
				className="md:col-span-2"
				entity={{ entityId: projectId, entityType: TaskableEntity.Project }}
			/>
			<div className="md:col-span-2">
				<TasksWidget
					entity={{
						entityId: projectId,
						entityType: TaskableEntity.Project,
					}}
				/>
			</div>
			<ContactsWidget projectId={projectId} className="md:col-span-4" />
		</>
	);
}
