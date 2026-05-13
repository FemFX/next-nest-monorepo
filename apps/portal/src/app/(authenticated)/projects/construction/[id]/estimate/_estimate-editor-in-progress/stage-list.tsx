import {
	DndContext,
	DragEndEvent,
	DragMoveEvent,
	DragOverEvent,
	PointerSensor,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Alert } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	getProjectStagesQueryKey,
	useReorderProjectStages,
} from '@manage-easy/sdk/hooks/projectsStages';
import { useReorderProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';
import {
	type ProjectStageEntity,
	ProjectStatus,
	type ProjectWorkEntity,
	ProjectWorkStatus,
} from '@manage-easy/sdk/types';
import { For, ScrollArea } from '@manage-easy/ui';
import { useQueryClient } from '@tanstack/react-query';
import { memo, useEffect, useState } from 'react';
import { EstimateEditorStageAdder } from './stage/stage-add-button';
import { EstimateEditorStageViewer } from './stage/stage-viewer';
import { EstimateEditorWorkList } from './work-list';

export function EstimateEditorStagesList({
	stages,
	projectId,
}: {
	stages: ProjectStageEntity[];
	projectId: number;
}) {
	const { data: projectStatus } = useGetProject(projectId, {
		query: { select: (data) => data.status },
	});
	const queryClient = useQueryClient();
	const [orderedStages, setOrderedStages] = useState(stages);
	const [orderedWorks, setOrderedWorks] = useState<ProjectWorkEntity[]>([]);

	const { mutateAsync: reorderStages } = useReorderProjectStages();
	const { mutateAsync: reorderWorks } = useReorderProjectWorks({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
			},
		},
	});

	useEffect(() => {
		const allWorks = stages.flatMap((stage) => stage.works);
		setOrderedWorks(allWorks);
		setOrderedStages(stages);
	}, [stages]);

	const onDragStart = () => {
		setCursorPosition({ x: 0, y: 0 });
	};

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 1 },
		}),
	);

	const onDragEnd = async ({ active, over }: DragEndEvent) => {
		const updatedWorks = [...orderedWorks];
		const updatedStages = [...orderedStages];

		let worksChanged = false;
		let stagesChanged = false;

		if (active.data.current?.type === 'work' && over) {
			const activeItem = active.data.current.item;
			const overStageId =
				typeof over.id === 'string' && over.id.startsWith('stage-')
					? Number(over.id.split('-')[1])
					: over.data.current?.item.stageId;

			if (!overStageId) return;

			const newWorks = updatedWorks.map((work) =>
				work.id === activeItem.id ? { ...work, stageId: overStageId } : work,
			);

			const overIndex = newWorks.findIndex(
				(work) => work.id === over.data.current?.item.id,
			);
			const activeIndex = newWorks.findIndex(
				(work) => work.id === activeItem.id && work.stageId === overStageId,
			);

			if (activeIndex !== overIndex) {
				const [removed] = newWorks.splice(activeIndex, 1);
				newWorks.splice(overIndex, 0, removed);
				worksChanged = true;
			}
			if (activeItem.stageId !== overStageId) {
				worksChanged = true;
			}
			worksChanged = true;

			updatedWorks.length = 0;
			updatedWorks.push(...newWorks);
		}

		if (over && typeof over.id === 'string' && typeof active.id === 'string') {
			const activeIndex = updatedStages.findIndex(
				(stage) => stage.id === Number((active.id as string)?.split('-')[1]),
			);
			const overIndex = updatedStages.findIndex(
				(stage) => stage.id === Number((over.id as string)?.split('-')[1]),
			);

			if (activeIndex !== overIndex) {
				const [removed] = updatedStages.splice(activeIndex, 1);
				updatedStages.splice(overIndex, 0, removed);
				stagesChanged = true;
			}
		}

		if (worksChanged) {
			await reorderWorks({
				data: updatedWorks.map((w, idx) => ({
					workId: w.id,
					stageId: w.stageId,
					order: idx + 1,
				})),
			});

			setOrderedWorks(updatedWorks);
		}

		if (stagesChanged) {
			await reorderStages({
				data: updatedStages.map((s, idx) => ({
					stageId: s.id,
					order: idx + 1,
				})),
			});
			setOrderedStages(updatedStages);
		}
	};

	function onDragOver({ active, over }: DragOverEvent) {
		if (!over) return;

		const activeItem = active.data.current?.item;
		const overStageId =
			typeof over.id === 'string' && over.id.startsWith('stage-')
				? Number(over.id.split('-')[1])
				: null;

		if (active.data.current?.type === 'work' && overStageId) {
			if (activeItem.stageId !== overStageId) {
				setOrderedWorks((prev) => {
					const updatedWorks = prev.map((work) =>
						work.id === activeItem.id
							? { ...work, stageId: overStageId }
							: work,
					);
					return updatedWorks;
				});
			}
		}
	}
	const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
	const onDragMove = (event: DragMoveEvent) => {
		const { delta } = event;
		setCursorPosition((prev) => ({
			x: prev.x + delta.x,
			y: delta.y,
		}));
	};

	return (
		<DndContext
			sensors={sensors}
			// collisionDetection={closestCenter}
			onDragEnd={onDragEnd}
			onDragStart={onDragStart}
			onDragOver={onDragOver}
			onDragMove={onDragMove}
			modifiers={[restrictToVerticalAxis]}
		>
			<SortableContext
				items={orderedStages.map((stage) => `stage-${stage.id}`)}
				strategy={verticalListSortingStrategy}
			>
				{projectStatus && projectStatus !== ProjectStatus.Draft && (
					<Alert
						theme="danger"
						className="mt-2"
						title="Внимание"
						message={
							<p>
								Меняйте смету только если изменен ход работ по итогам доп
								соглашений или если были ошибочно учтены какие-то работы или
								ресурсы (влияет на отчет план-факт).
							</p>
						}
					/>
				)}
				<ScrollArea>
					<div className="flex h-full flex-col gap-[24px] py-2.5">
						<For each={orderedStages}>
							{(stage, index) => (
								<MemorizedSortableItem
									key={stage.id}
									stage={stage}
									index={index}
									projectId={projectId}
									works={orderedWorks.filter((w) => w.stageId === stage.id)}
									cursorPosition={cursorPosition}
								/>
							)}
						</For>
						<EstimateEditorStageAdder projectId={projectId} />
					</div>
				</ScrollArea>
			</SortableContext>
		</DndContext>
	);
}

const MemorizedSortableItem = memo(SortableItem);

function SortableItem({
	index,
	stage,
	projectId,
	works,
	cursorPosition,
}: {
	index: number;
	stage: ProjectStageEntity;
	projectId: number;
	works: ProjectWorkEntity[];
	cursorPosition: { x: number; y: number };
}) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({
		id: `stage-${stage.id}`,
		data: { item: stage, type: 'stage' },
	});
	const { x = 0, y = 0 } = transform || {};
	const style = {
		transform: `translate3d(${x}px, ${y}px, 0)`,
		transition,
	};

	function getProjectStageStatus(stage: ProjectStageEntity) {
		return stage.works.length > 0
			? stage.works.some((work) => work.status === ProjectWorkStatus.InProgress)
				? ProjectWorkStatus.InProgress
				: stage.works.every(
							(work) => work.status === ProjectWorkStatus.Completed,
						)
					? ProjectWorkStatus.Completed
					: ProjectWorkStatus.Open
			: ProjectWorkStatus.Open;
	}

	return (
		<div
			style={style}
			ref={setNodeRef}
			{...attributes}
			{...listeners}
			className={cn(
				'size-full rounded-[8px] border border-[#97B4FF]/50 bg-white py-[12px]',
				{
					'z-99': isDragging,
				},
			)}
		>
			<EstimateEditorStageViewer
				stageId={stage.id}
				title={stage.title}
				planAmount={Number(stage.amount)}
				paidAmount={Number(stage.actualAmount)}
				actualAmount={Number(
					stage.works.reduce(
						(a, b) =>
							a +
							b.actualMaterialPrice +
							b.actualWorkPrice +
							b.actualOtherExpenses,
						0,
					),
				)}
				index={index}
				status={getProjectStageStatus(stage)}
				stage={stage}
			/>
			<EstimateEditorWorkList
				projectId={projectId}
				stageId={stage.id}
				stageIndex={index}
				works={works}
				cursorPosition={cursorPosition}
			/>
		</div>
	);
}
