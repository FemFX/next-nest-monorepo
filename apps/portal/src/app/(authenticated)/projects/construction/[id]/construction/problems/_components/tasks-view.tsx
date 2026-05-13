'use client';

import { TasksKanban } from '@/app/(authenticated)/tasks/_components/kanban';
import { TasksProvider } from '@/app/(authenticated)/tasks/_components/provider';
import { cn } from '@manage-easy/cn';
import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { ProblemHeader } from '../../@navbar/problems/[problemId]/_header';

export const ProblemTasksView = ({
	problemId,
	projectId,
}: { problemId: number; projectId: number }) => {
	const { data: tasks } = useGetTasks({
		entityId: problemId,
		entityType: TaskableEntity.ProjectIssue,
	});
	return (
		<>
			<div
				className={cn({
					'max-w-[calc(100%-210px)]': (tasks ?? []).length > 0,
				})}
			>
				<ProblemHeader id={problemId} projectId={projectId} />
			</div>
			<TasksProvider isArchived>
				<TasksKanban
					small
					entity={{
						entityId: problemId,
						entityType: TaskableEntity.ProjectIssue,
					}}
				/>
			</TasksProvider>
		</>
	);
};
