'use client';

import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import type { TaskableEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';

import { TasksCollectionWrapper } from '@/app-configuration/collection-wrappers/tasks-collection-wrapper';
import { cn } from '@manage-easy/cn';
import dynamic from 'next/dynamic';

const TaskChartInner = dynamic(() =>
	import('./task-chart-inner').then((e) => e.TaskChartInner),
);

export function TaskChart({
	entity,
	className,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	className?: string;
}) {
	const { data: tasks } = useGetTasks({
		entityId: entity?.entityId,
		entityType: entity?.entityType,
	});

	return (
		<SingleWidget
			className={cn('size-full min-w-[220px] 2xl:min-w-[260px]', className)}
			title="Прогресс задач"
		>
			<TasksCollectionWrapper
				illustrationHeight={150}
				illustrationWidth={150}
				entity={entity}
				isEmpty={(tasks?.length ?? 0) === 0}
				description="Здесь будет прогресс по задачам"
			>
				<TaskChartInner tasks={tasks ?? []} />
			</TasksCollectionWrapper>
		</SingleWidget>
	);
}
