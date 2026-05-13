import { ReportHeader } from '@/app/(authenticated)/projects/construction/[id]/construction/@navbar/reports/[reportId]/_header';
import { AttachmentsWidget } from '@/components/(attachments)/attachments-widget';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { tasksService } from '@manage-easy/sdk/axios';
import { AttachmentableEntity, TaskableEntity } from '@manage-easy/sdk/types';
import { ProjectConstructionReportPageInner } from './_inner';
import { ProjectReportCommentsView } from './components/comments-view';
import { ReportTasksView } from './components/tasks-view';

type Params = Promise<{ id: string; reportId: string }>;

export default async function ProjectConstructionReportPage({
	params,
}: {
	params: Params;
}) {
	const { id, reportId } = await params;
	const projectId = Number(id);
	const { data: tasks } = await tasksService.getTasks({
		entityId: Number(reportId),
		entityType: TaskableEntity.ProjectReport,
	});
	return (
		<div className="size-full flex flex-col gap-[12px] overflow-hidden">
			<ViewSwitcherPanel
				id="dashboard"
				views={['dashboard', 'comments', 'tasks']}
				className="flex flex-col gap-3"
			>
				<ReportHeader id={Number(reportId)} projectId={projectId} />
				<div className="h-[calc(100%-72px)] w-full overflow-y-auto">
					<ProjectConstructionReportPageInner id={Number(reportId)} />
					<div className="mt-5">
						<AttachmentsWidget
							entity={AttachmentableEntity.ProjectReport}
							entityId={Number(reportId)}
							limit={3}
						/>
					</div>
				</div>
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="comments"
				className="flex flex-col gap-3"
				views={['dashboard', 'comments', 'tasks']}
			>
				<ReportHeader id={Number(reportId)} projectId={projectId} />
				<ProjectReportCommentsView id={Number(reportId)} />
			</ViewSwitcherPanel>

			<ViewSwitcherPanel
				id="tasks"
				className="flex flex-col gap-3 overflow-hidden"
				views={['dashboard', 'comments', 'tasks']}
			>
				<ReportTasksView reportId={Number(reportId)} projectId={projectId} />
			</ViewSwitcherPanel>
		</div>
	);
}
