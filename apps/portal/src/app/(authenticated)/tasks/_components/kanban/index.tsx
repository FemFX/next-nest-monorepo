'use client';

import { useEffect, useMemo, useState } from 'react';

import { TaskCard } from '@/app-configuration/cards/task-card';
import { TasksCollectionWrapper } from '@/app-configuration/collection-wrappers/tasks-collection-wrapper';
import { KanbanColumn } from '@/components/kanban/column';
import { useUser } from '@/components/providers/session.provider';
import { filterItems, fuseOptions } from '@/utils/fuse';
import { useMobile } from '@gravity-ui/uikit';
import {
	DragDropContext,
	type DragStart,
	type DropResult,
	Droppable,
} from '@hello-pangea/dnd';
import { cn } from '@manage-easy/cn';
import { useGetTasks, useReorderTasks } from '@manage-easy/sdk/hooks/tasks';
import {
	type TaskEntity,
	TaskStatus,
	type TaskableEntity,
} from '@manage-easy/sdk/types';
import { useQueryState } from 'nuqs';
import { prepareColumns, updateSortIndices } from './utils';

export function TasksKanban({
	entity,
	small,
	link,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	small?: boolean;
	link?: (id: string | number) => string;
}) {
	const [query] = useQueryState('query', {
		defaultValue: '',
	});
	const { data, isLoading } = useGetTasks(entity);
	const [isDisabled, setIsDisabled] = useState<TaskStatus[]>([]);

	const filteredData = useMemo(
		() => filterItems(data ?? [], query, fuseOptions),
		[data, query],
	);

	const [columns, setColumns] = useState(prepareColumns(filteredData ?? []));
	const user = useUser();

	useEffect(() => {
		setColumns(prepareColumns(filteredData ?? []));
	}, [filteredData]);

	const { mutateAsync: reorderTasks } = useReorderTasks();

	const onDragEnd = async (result: DropResult) => {
		setIsDisabled([]);

		// if (user.role === 'Client') {
		// 	return;
		// }
		const { destination, source, draggableId } = result;
		const task = filteredData?.find((t) => t.id === +draggableId);
		if (!task) {
			return;
		}

		const userIsCreator =
			task?.ownerId === user.id || task?.creator?.userId === user.id;
		const userIsObserver = task?.observers.some((e) => e.userId === user.id);

		if (!user.isAdmin) {
			if (source.droppableId === TaskStatus.Completed) {
				return;
			}
			if (destination?.droppableId === TaskStatus.Completed && !userIsCreator) {
				return;
			}

			if (userIsObserver) {
				return;
			}
		}

		if (
			!destination ||
			(destination.droppableId === source.droppableId &&
				destination.index === source.index)
		) {
			return;
		}

		const newColumns = [...columns];
		const sourceColumn = newColumns.find(
			(column) => column.status === source.droppableId,
		);
		const destColumn = newColumns.find(
			(column) => column.status === destination.droppableId,
		);

		if (sourceColumn && destColumn) {
			const movedTask = sourceColumn.tasks[source.index];

			if (movedTask) {
				// Remove from source column
				sourceColumn.tasks.splice(source.index, 1);
				// Add to destination column at the new index
				destColumn.tasks.splice(destination.index, 0, movedTask);

				// Update status and sort index
				movedTask.status = destColumn.status;

				// Update sort indices
				sourceColumn.tasks = updateSortIndices(sourceColumn.tasks);
				destColumn.tasks = updateSortIndices(destColumn.tasks);

				const updatedTasks = [...sourceColumn.tasks, ...destColumn.tasks].map(
					(task) => ({
						taskId: task.id,
						order: task.order,
						status: task.status,
					}),
				);
				//TODO
				await reorderTasks({
					data: { data: updatedTasks },
				});

				setColumns(newColumns);
			}
		}
	};
	function onDragStart(dragStart: DragStart) {
		if (user.isAdmin) {
			setIsDisabled([]);
			return;
		}
		const task = data?.find((task) => task.id === +dragStart.draggableId);
		if (!task) {
			return;
		}

		const userIsCreator =
			task?.ownerId === user.id || task?.creator?.userId === user.id;
		const userIsObserver = task?.observers.some((e) => e.userId === user.id);

		if (dragStart.source.droppableId === TaskStatus.Completed) {
			setIsDisabled([TaskStatus.Done, TaskStatus.InProgress, TaskStatus.Open]);
		}
		if (
			dragStart.source.droppableId !== TaskStatus.Completed &&
			!userIsCreator
		) {
			setIsDisabled([TaskStatus.Completed]);
		}
		if (userIsObserver) {
			setIsDisabled([
				TaskStatus.Done,
				TaskStatus.InProgress,
				TaskStatus.Open,
				TaskStatus.Completed,
			]);
		}
	}
	const isMobile = useMobile();
	return (
		<TasksCollectionWrapper
			className={cn('h-full overflow-hidden')}
			entity={entity}
			isEmpty={!isLoading && filteredData?.length === 0}
		>
			<div
				className={cn('h-full overflow-hidden', {
					'pr-[200px]': small && !isMobile,
				})}
			>
				<div className="size-full flex items-center overflow-x-auto overflow-y-hidden">
					<DragDropContext onDragStart={onDragStart} onDragEnd={onDragEnd}>
						<Droppable direction="horizontal" droppableId="lists" type="list">
							{(provided) => (
								<ol
									ref={provided.innerRef}
									className="flex h-full gap-x-[32px]"
								>
									{columns.map(({ tasks, ...column }) => (
										<KanbanColumn<TaskStatus, TaskEntity>
											CardComponent={TaskCard}
											key={column.status}
											column={column}
											isDisabled={
												isDisabled.findIndex(
													(disabled) => disabled === column.status,
												) !== -1
											}
											items={tasks}
											small={small}
											link={link}
											draggable
										/>
									))}
									<div className="w-1 shrink-0" />
								</ol>
							)}
						</Droppable>
					</DragDropContext>
				</div>
			</div>
		</TasksCollectionWrapper>
	);
}
