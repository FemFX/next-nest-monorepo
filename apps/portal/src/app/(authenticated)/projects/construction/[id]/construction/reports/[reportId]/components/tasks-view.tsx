'use client';

import { cn } from '@manage-easy/cn';
import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import { TaskableEntity } from '@manage-easy/sdk/types';

import { TasksKanban } from '@/app/(authenticated)/tasks/_components/kanban';
import { TasksProvider } from '@/app/(authenticated)/tasks/_components/provider';
import { useMobile } from '@gravity-ui/uikit';
import { ReportHeader } from '../../../@navbar/reports/[reportId]/_header';

export const ReportTasksView = ({
	reportId,
	projectId,
}: { reportId: number; projectId: number }) => {
	const { data: tasks } = useGetTasks({
		entityId: reportId,
		entityType: TaskableEntity.ProjectReport,
	});
	const isMobile = useMobile();
	return (
		<>
			<div
				className={cn({
					'max-w-[calc(100%-210px)]': !isMobile && (tasks ?? []).length > 0,
				})}
			>
				<ReportHeader id={reportId} projectId={projectId} />
			</div>
			<TasksProvider isArchived>
				<TasksKanban
					small
					entity={{
						entityId: reportId,
						entityType: TaskableEntity.ProjectReport,
					}}
				/>
			</TasksProvider>
		</>
	);
};
