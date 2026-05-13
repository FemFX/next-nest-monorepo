import { RefObject, useEffect, useRef, useState } from 'react';

import NiceModal from '@ebay/nice-modal-react';
import { Bars, Plus, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	Checkbox,
	Divider,
	Icon,
	Text,
	Tooltip,
	useOutsideClick,
} from '@gravity-ui/uikit';

import { dynamicComponent } from '@/utils/dynamic-component';

import { ProjectStageChecklistsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-stage-checklists-collection-wrapper';
import {
	DndContext,
	DragEndEvent,
	PointerSensor,
	closestCenter,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
	SortableContext,
	arrayMove,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
	useCreateProjectStageChecklistItem,
	useGetProjectStageChecklistItems,
	useReorderProjectStageChecklists,
	useUpdateProjectStageChecklistItem,
} from '@manage-easy/sdk/hooks/projectStageChecklistItems';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import type { ProjectStageChecklistItemEntity } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

const DeleteProjectStageChecklistItemDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project-stage-checklist-item').then(
		(e) => e.DeleteProjectStageChecklistItemDialog,
	),
);

export function StageChecklists({
	projectId,
	stageId,
}: {
	projectId: number;
	stageId: number;
}) {
	const { data: checklistItems } = useGetProjectStageChecklistItems(stageId);

	const [localItems, setLocalItems] = useState(
		(checklistItems ?? []).sort((a, b) => a.order - b.order),
	);

	useEffect(() => {
		setLocalItems(checklistItems ?? []);
	}, [checklistItems]);
	const { mutateAsync: reorder } = useReorderProjectStageChecklists();

	const onDragEnd = async (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = localItems.findIndex((item) => item.id === active.id);
		const newIndex = localItems.findIndex((item) => item.id === over.id);
		const newOrder = arrayMove(localItems, oldIndex, newIndex);

		setLocalItems(newOrder);
		await reorder({
			data: newOrder.map((item, index) => ({ id: item.id, order: index })),
		});
	};

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 1 },
		}),
	);

	return (
		<ProjectStageChecklistsCollectionWrapper
			stageId={stageId}
			projectId={projectId}
			isEmpty={(checklistItems ?? []).length === 0}
		>
			<DndContext
				sensors={sensors}
				collisionDetection={closestCenter}
				onDragEnd={onDragEnd}
				modifiers={[restrictToVerticalAxis]}
			>
				<SortableContext
					items={localItems ?? []}
					strategy={verticalListSortingStrategy}
				>
					<div className="mb-[12px] flex flex-col">
						{localItems.map((checklist, idx) => (
							<SortableChecklistItem
								key={checklist.id}
								index={idx}
								checklist={checklist}
								projectId={projectId}
							/>
						))}
					</div>
					<div className="pb-[12px]">
						<CreateChecklistItemButton
							stageId={stageId}
							projectId={projectId}
						/>
					</div>
				</SortableContext>
			</DndContext>
		</ProjectStageChecklistsCollectionWrapper>
	);
}

export function SortableChecklistItem({
	index,
	checklist,
	projectId,
}: {
	index: number;
	checklist: ProjectStageChecklistItemEntity;
	projectId: number;
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({ id: checklist.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div className="hover:bg-black/10">
			<div
				ref={setNodeRef}
				style={style}
				className="flex items-center justify-between gap-2"
			>
				<div
					key={checklist.id}
					className="flex w-full items-center justify-between py-[6px]"
				>
					<div className="flex items-center gap-2">
						<button {...attributes} {...listeners} className="cursor-grab">
							<Icon data={Bars} size={12} />
						</button>
						<ChecklistItemCheckbox projectId={projectId} item={checklist} />
						<div className="flex gap-2 font-bold">
							<span>{index + 1}.</span>
							<CheckboxItemTitle id={checklist.id} title={checklist.title} />
						</div>
					</div>
					<DeleteChecklistItemButton
						projectId={projectId}
						itemId={checklist.id}
					/>
				</div>
			</div>

			<Divider />
		</div>
	);
}

function ChecklistItemCheckbox({
	item,
	projectId,
}: {
	item: ProjectStageChecklistItemEntity;
	projectId: number;
}) {
	const [isChecked, setIsChecked] = useState(item.isChecked);
	const queryClient = useQueryClient();
	const { mutateAsync: updateCheckListItem } =
		useUpdateProjectStageChecklistItem({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
				// onMutate: async (newTodo) => {
				// 	await queryClient.cancelQueries({ queryKey: getTaskQueryKey(stageId) });

				// 	const previousTodo = queryClient.getQueryData(getTaskQueryKey(stageId));

				// 	return { previousTodo, newTodo };
				// },
				// onError: (err, newTodo, context) => {
				// 	// @ts-expect-error
				// 	queryClient.setQueryData(getTaskQueryKey(stageId), context.previousTodo);
				// },
				// onSettled: async () => {
				// 	await queryClient.invalidateQueries({
				// 		queryKey: getTaskQueryKey(stageId),
				// 	});
				// },
			},
		});
	return (
		<Checkbox
			onUpdate={async (value) => {
				setIsChecked(value);
				await updateCheckListItem({
					id: item.id,
					data: { isChecked: value },
				});
			}}
			name={item.title}
			checked={isChecked}
		/>
	);
}

function CreateChecklistItemButton({
	stageId,
	projectId,
}: { stageId: number; projectId: number }) {
	const queryClient = useQueryClient();
	const { mutateAsync: createChecklistItem, isPending } =
		useCreateProjectStageChecklistItem({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});

	return (
		<Button
			onClick={() =>
				createChecklistItem({
					stageId,
					data: { title: 'Новый пункт чек-листа' },
				})
			}
			className="w-fit self-start"
			view="flat"
			size="xs"
			loading={isPending}
		>
			<Icon data={Plus} size={12} className="mr-1.5" />
			Добавить пункт
		</Button>
	);
}

function DeleteChecklistItemButton({
	itemId,
	projectId,
}: { itemId: number; projectId: number }) {
	return (
		<Button
			size="s"
			view="outlined"
			className="flex items-center justify-center"
			onClick={() =>
				NiceModal.show(DeleteProjectStageChecklistItemDialog, {
					itemId,
					projectId,
				})
			}
		>
			<Tooltip content="Удалить">
				<Icon data={TrashBin} size={14} />
			</Tooltip>
		</Button>
	);
}

export function CheckboxItemTitle({
	id,
	title: initialTitle,
}: {
	id: number;
	title: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const { mutateAsync: updateCheckListItem } =
		useUpdateProjectStageChecklistItem();

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: async () => {
			setIsEditing(false);
			await updateCheckListItem({
				id,
				data: { title },
			});
		},
	});

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (isEditing && spanRef.current && inputRef.current) {
			inputRef.current.style.width = `${spanRef.current.offsetWidth}px`;
		}
	}, [isEditing, title]);

	if (isEditing) {
		return (
			<div ref={ref}>
				<form
					onSubmit={async (e) => {
						e.preventDefault();
						setIsEditing(false);
						await updateCheckListItem({
							id,
							data: { title },
						});
					}}
				>
					<input
						ref={inputRef}
						// biome-ignore lint: reason
						autoFocus
						className="outline-hidden border-none"
						placeholder="Введите название"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
					/>

					<span
						ref={spanRef}
						className="pointer-events-none fixed z-[-1] whitespace-pre opacity-0"
					>
						{!title ? 'Введите название' : title}
					</span>
				</form>
			</div>
		);
	}

	return (
		<div
			onClick={() => setIsEditing(true)}
			onKeyDown={() => setIsEditing(true)}
		>
			<Text className="font-bold!" color={!title ? 'misc' : undefined}>
				{!title ? 'Введите название' : title}
			</Text>
		</div>
	);
}
