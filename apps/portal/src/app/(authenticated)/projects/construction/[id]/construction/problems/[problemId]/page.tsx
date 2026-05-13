import { AttachmentsWidget } from '@/components/(attachments)/attachments-widget';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { tasksService } from '@manage-easy/sdk/axios';
import { AttachmentableEntity, TaskableEntity } from '@manage-easy/sdk/types';
import { ProblemHeader } from '../../@navbar/problems/[problemId]/_header';
import { ProjectConstructionIssuePageInner } from '../../_components/issue-inner';
import { ProblemTasksView } from '../_components/tasks-view';
import { ProjectIssueCommentsView } from './_components/comments-view';

type Params = Promise<{ id: string; problemId: string }>;

export default async function ProjectConstructionProblemPage({
	params,
}: {
	params: Params;
}) {
	const { id, problemId } = await params;
	const projectId = Number(id);
	const { data: tasks } = await tasksService.getTasks({
		entityId: Number(problemId),
		entityType: TaskableEntity.ProjectIssue,
	});
	return (
		<div className="size-full flex flex-col gap-[12px] overflow-hidden">
			<ViewSwitcherPanel
				className="flex flex-col gap-3"
				id="dashboard"
				views={['dashboard', 'comments', 'tasks']}
			>
				<ProblemHeader id={Number(problemId)} projectId={projectId} />
				<div className="h-[calc(100%-72px)] w-full overflow-y-auto">
					<ProjectConstructionIssuePageInner id={Number(problemId)} />
					<div className="mt-5">
						<AttachmentsWidget
							entity={AttachmentableEntity.ProjectIssue}
							entityId={Number(problemId)}
						/>
					</div>
				</div>
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				className="flex flex-col gap-3"
				id="comments"
				views={['dashboard', 'comments', 'tasks']}
			>
				<ProblemHeader id={Number(problemId)} projectId={projectId} />
				<ProjectIssueCommentsView id={Number(problemId)} />
			</ViewSwitcherPanel>

			<ViewSwitcherPanel
				className="flex flex-col gap-3 overflow-hidden"
				id="tasks"
				views={['dashboard', 'comments', 'tasks']}
			>
				<ProblemTasksView problemId={Number(problemId)} projectId={projectId} />
			</ViewSwitcherPanel>
		</div>
	);
}
