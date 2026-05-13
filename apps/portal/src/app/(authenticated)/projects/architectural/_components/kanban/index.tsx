'use client';

import { memo, useEffect, useMemo, useState } from 'react';

import {
	useGetArchitecturalProjects,
	useReorderArchitecturalProjects,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import type {
	ArchitecturalProjectEntity,
	ArchitecturalProjectStatus,
} from '@manage-easy/sdk/types';

import { ArchitecturalProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/architectural-projects-collection-wrapper';

import { filterItems, fuseOptions } from '@/utils/fuse';
import {
	DndContext,
	DragEndEvent,
	DragStartEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useQueryState } from 'nuqs';
import { KanbanColumn } from '../../../construction/_components/kanban/column';
import { ArchitecturalProjectCard } from '../grid/architectural-project-card';
import { prepareColumns, updateSortIndices } from './utils';

export function ArchitecturalProjectsKanban() {
	const [query] = useQueryState('query', {
		defaultValue: '',
	});
	const { data, isLoading } = useGetArchitecturalProjects();
	const filteredData = useMemo(
		() => filterItems(data ?? [], query, fuseOptions),
		[data, query],
	);
	const [columns, setColumns] = useState(prepareColumns(filteredData ?? []));
	const { mutateAsync: reorderProjects } = useReorderArchitecturalProjects();
	const [dragging, setDragging] = useState(false);

	useEffect(() => {
		setColumns(prepareColumns(filteredData ?? []));
	}, [filteredData]);

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 5 },
		}),
	);

	const onDragStart = ({ active }: DragStartEvent) => {
		setDragging(true);
	};

	const onDragEnd = async ({ active, over }: DragEndEvent) => {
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
	};

	return (
		<ArchitecturalProjectsCollectionWrapper
			isEmpty={!isLoading && filteredData?.length === 0}
		>
			<div className="h-full overflow-hidden">
				<div className="relative flex size-full items-center gap-5 overflow-x-auto overflow-y-hidden">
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
								<KanbanColumn<
									ArchitecturalProjectStatus,
									ArchitecturalProjectEntity
								>
									CardComponent={(props) => (
										<SortableArchitecturalProjectCard
											{...props}
											dragging={dragging}
										/>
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
		</ArchitecturalProjectsCollectionWrapper>
	);
}
const SortableArchitecturalProjectCard = memo(
	({
		item,
		dragging,
	}: { item: ArchitecturalProjectEntity; dragging: boolean }) => {
		const { attributes, listeners, setNodeRef, transform, transition } =
			useSortable({ id: item.id });

		const style = {
			transform: CSS.Transform.toString(transform),
			transition,
		};

		return (
			<div ref={setNodeRef} style={style} {...attributes} {...listeners}>
				<ArchitecturalProjectCard item={item} isDragging={dragging} />
			</div>
		);
	},
);
