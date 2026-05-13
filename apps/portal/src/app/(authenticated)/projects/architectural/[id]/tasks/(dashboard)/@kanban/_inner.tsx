'use client';
import { TasksKanban } from '@/app/(authenticated)/tasks/_components/kanban';
import { routes } from '@/lib/routes';
import { TaskableEntity } from '@manage-easy/sdk/types';

export function ProjectTasksKanbanViewInner({
	projectId,
}: { projectId: number }) {
	return (
		<TasksKanban
			link={(id) => routes.architecturalProjectTask(projectId, id)}
			entity={{
				entityId: projectId,
				entityType: TaskableEntity.ArchitecturalProject,
			}}
		/>
	);
}
