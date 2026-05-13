'use client';

import {
	DndContext,
	DragEndEvent,
	DragStartEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';

import {
	useGetProjects,
	useReorderProjects,
} from '@manage-easy/sdk/hooks/projects';
import type { ProjectStatus } from '@manage-easy/sdk/types';

import {
	ProjectCard,
	ProjectCardProps,
} from '@/app-configuration/cards/project-card';
import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { filterItems, fuseOptions } from '@/utils/fuse';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { useQueryState } from 'nuqs';
import { KanbanColumn } from './column';
import { prepareColumns, updateSortIndices } from './utils';

export function ProjectsKanban() {
	const [query] = useQueryState('query', {
		defaultValue: '',
	});
	const { data, isLoading } = useGetProjects(
		{},
		{
			query: {
				select: (data) =>
					data.map((project) => ({
						id: project.id,
						labels: project.labels,
						title: project.title,
						description: project.description,
						totalWorksCount: project.totalWorksCount,
						members: project.members,
						completedWorksCount: project.completedWorksCount,
						tasksProgress: project.tasksProgress,
						worksProgress: project.worksProgress,
						totalTasksCount: project.totalTasksCount,
						status: project.status,
						completedTasksCount: project.completedTasksCount,
						deadline: project.deadline,
						order: project.order,
					})),
			},
		},
	);
	const filteredData = useMemo(
		() => filterItems(data ?? [], query, fuseOptions),
		[data, query],
	);
	const [columns, setColumns] = useState(prepareColumns(filteredData ?? []));
	const { mutateAsync: reorderProjects } = useReorderProjects();
	const [dragging, setDragging] = useState(false);

	useEffect(() => {
		setColumns(prepareColumns(filteredData ?? []));
	}, [filteredData]);

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 5 },
		}),
	);

	const onDragStart = useCallback(({ active }: DragStartEvent) => {
		setDragging(true);
	}, []);

	const onDragEnd = useCallback(
		async ({ active, over }: DragEndEvent) => {
			setDragging(false);
			if (!over) return;

			const sourceColumn = columns.find((col) =>
				col.projects.some((project) => project.id === active.id),
			);
			const destColumn = columns.find((col) =>
				col.projects.some((project) => project.id === over.id),
			);

			if (!sourceColumn || !destColumn) return;

			const movedProject = sourceColumn.projects.find(
				(project) => project.id === active.id,
			);

			if (movedProject) {
				sourceColumn.projects = sourceColumn.projects.filter(
					(project) => project.id !== active.id,
				);

				const targetIndex = destColumn.projects.findIndex(
					(project) => project.id === over.id,
				);

				destColumn.projects.splice(
					targetIndex === -1 ? destColumn.projects.length : targetIndex,
					0,
					movedProject,
				);

				movedProject.status = destColumn.status;
				sourceColumn.projects = updateSortIndices(sourceColumn.projects);
				destColumn.projects = updateSortIndices(destColumn.projects);

				const updatedProjects = [
					...sourceColumn.projects,
					...destColumn.projects,
				].map((project) => ({
					projectId: project.id,
					order: project.order,
				}));

				await reorderProjects({ data: updatedProjects });
				setColumns([...columns]);
			}
		},
		[columns, reorderProjects],
	);

	return (
		<ProjectsCollectionWrapper
			isEmpty={!isLoading && filteredData?.length === 0}
			className="rounded-[8px]"
		>
			<div className="h-full overflow-hidden">
				<div className="relative flex size-full list-none items-center gap-5 overflow-x-auto overflow-y-hidden">
					<DndContext
						sensors={sensors}
						collisionDetection={closestCenter}
						onDragStart={onDragStart}
						onDragEnd={onDragEnd}
						modifiers={[restrictToVerticalAxis]}
					>
						{columns.map(({ projects, ...column }) => (
							<SortableContext
								key={column.status}
								items={projects.map((project) => project.id)}
								strategy={verticalListSortingStrategy}
							>
								<KanbanColumn<ProjectStatus, ProjectCardProps>
									CardComponent={(props) => (
										<SortableProjectCard {...props} dragging={dragging} />
									)}
									column={column}
									items={projects}
									isDisabled={false}
								/>
							</SortableContext>
						))}
					</DndContext>
				</div>
			</div>
		</ProjectsCollectionWrapper>
	);
}

const SortableProjectCard = memo(
	({ item, dragging }: { item: ProjectCardProps; dragging: boolean }) => {
		const { attributes, listeners, setNodeRef, transform, transition } =
			useSortable({ id: item.id });

		const style = {
			transform: CSS.Transform.toString(transform),
			transition,
		};

		return (
			<div ref={setNodeRef} style={style} {...attributes} {...listeners}>
				<ProjectCard item={item} isDragging={dragging} />
			</div>
		);
	},
);
