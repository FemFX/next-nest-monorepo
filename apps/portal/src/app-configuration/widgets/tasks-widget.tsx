'use client';

import { useMobile } from '@gravity-ui/uikit';
import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import { type TaskEntity, type TaskableEntity } from '@manage-easy/sdk/types';
import { TabsWidget } from '@manage-easy/ui';
import { Virtuoso } from 'react-virtuoso';

import { TaskCard } from '@/app-configuration/cards/task-card';
import { TasksCollectionWrapper } from '@/app-configuration/collection-wrappers/tasks-collection-wrapper';

export function TasksWidget({
	entity,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
}) {
	const { data } = useGetTasks(
		{
			entityType: entity?.entityType,
			entityId: entity?.entityId,
		},
		{
			query: {
				select: (data) => ({
					newTasks: data.filter((task) => task.status === 'Open'),
					importantTasks: data.filter(
						(task) =>
							task.priority === 'High' &&
							task.status !== 'Done' &&
							task.status !== 'Completed',
					),
				}),
			},
		},
	);

	const isMobile = useMobile();

	return (
		<TabsWidget
			tabs={[
				{
					id: 'newTasks',
					label: isMobile ? 'Входящие' : 'Новые задачи',
					counter: data?.newTasks?.length ?? 0,
					children: <NewTasksTab entity={entity} data={data?.newTasks ?? []} />,
				},
				{
					id: 'importantTasks',
					label: isMobile ? 'Важные' : 'Важные задачи',
					counter: data?.importantTasks?.length ?? 0,
					children: (
						<ImportantTasksTab
							entity={entity}
							data={data?.importantTasks ?? []}
						/>
					),
				},
			]}
		/>
	);
}

function NewTasksTab({
	data,
	entity,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	data: TaskEntity[];
}) {
	const isMobile = useMobile();
	return (
		<TasksCollectionWrapper
			entity={entity}
			illustrationHeight={150}
			illustrationWidth={isMobile ? 150 : undefined}
			borderNone
			className="h-[350px]! md:h-[400px]!"
			description="На этой неделе у вас нет новых задач"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="h-[350px]! md:h-[400px]!"
				data={data}
				itemContent={(_, task) => (
					<TaskCard key={`new-${task.id}`} hasBorderBottom item={task} />
				)}
			/>
		</TasksCollectionWrapper>
	);
}

function ImportantTasksTab({
	data,
	entity,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	data: TaskEntity[];
}) {
	const isMobile = useMobile();
	return (
		<TasksCollectionWrapper
			entity={entity}
			borderNone
			illustrationHeight={150}
			illustrationWidth={isMobile ? 150 : undefined}
			className="h-[350px]! md:h-[400px]!"
			description="Нет срочных задач"
			isEmpty={data.length === 0}
		>
			<Virtuoso
				className="h-[350px]! md:h-[400px]!"
				data={data}
				itemContent={(_, task) => (
					<TaskCard
						key={`important-tasks-${task.id}`}
						hasBorderBottom
						item={task}
					/>
				)}
			/>
		</TasksCollectionWrapper>
	);
}
