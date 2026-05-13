'use client';
import { RefObject, useEffect, useRef, useState } from 'react';

import { StageChecklistsCollectionWrapper } from '@/app-configuration/collection-wrappers/stage-checklists-collection-wrapper';
import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Bars, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	ButtonButtonProps,
	Divider,
	Icon,
	Text,
	Tooltip,
	useOutsideClick,
} from '@gravity-ui/uikit';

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
import { useGetStage, useUpdateStage } from '@manage-easy/sdk/hooks/stages';

const DeleteStageChecklistItemDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-stage-checklist-item').then(
		(e) => e.DeleteStageChecklistItemDialog,
	),
);

export function StageChecklists({
	stageId,
}: {
	stageId: number;
}) {
	const { data: checklistItems } = useGetStage(stageId, {
		query: {
			select: (data) =>
				data.checklistItems.map((title, index) => ({
					id: `${title}-${index}`,
					title,
				})),
		},
	});

	const [localItems, setLocalItems] = useState(checklistItems ?? []);

	useEffect(() => {
		setLocalItems(checklistItems ?? []);
	}, [checklistItems]);
	const { mutateAsync: updateStage } = useUpdateStage();

	const handleDragEnd = async (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = localItems.findIndex((item) => item.id === active.id);
		const newIndex = localItems.findIndex((item) => item.id === over.id);
		if (oldIndex === -1 || newIndex === -1) return;

		const newItems = arrayMove(localItems, oldIndex, newIndex);
		setLocalItems(newItems);

		try {
			await updateStage({
				id: stageId,
				data: { checklistItems: newItems.map((item) => item.title) },
			});
		} catch {
			setLocalItems(localItems);
		}
	};

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 1 },
		}),
	);

	return (
		<StageChecklistsCollectionWrapper
			isEmpty={checklistItems?.length === 0}
			borderNone
			stageId={stageId}
		>
			<DndContext
				sensors={sensors}
				collisionDetection={closestCenter}
				onDragEnd={handleDragEnd}
				modifiers={[restrictToVerticalAxis]}
			>
				<SortableContext
					items={localItems ?? []}
					strategy={verticalListSortingStrategy}
				>
					<div className="flex flex-col gap-4">
						<div className="flex flex-col">
							{localItems?.map((item, index) => (
								<SortableChecklistItem
									key={item.id}
									index={index}
									item={item}
									checklistItems={localItems}
									stageId={stageId}
								/>
							))}
						</div>
						<div>
							<CreateChecklistItemButton
								view="outlined-action"
								size="m"
								stageId={stageId}
							/>
						</div>
					</div>
				</SortableContext>
			</DndContext>
		</StageChecklistsCollectionWrapper>
	);
}
export function SortableChecklistItem({
	index,
	item,
	checklistItems,
	stageId,
}: {
	index: number;
	item: { id: string; title: string };
	checklistItems: { id: string; title: string }[];
	stageId: number;
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({ id: item.id });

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
				<div className="flex items-center gap-2">
					<button {...attributes} {...listeners} className="cursor-grab">
						<Icon data={Bars} size={12} />
					</button>
					<div className="flex items-center gap-1 py-[6px]">
						<span>{index + 1}.</span>
						<CheckboxItemTitle
							index={index}
							title={item.title}
							checklistItems={checklistItems.map((item) => item.title)}
							stageId={stageId}
						/>
					</div>
				</div>
				<DeleteChecklistItemButton
					index={index}
					checklistItems={checklistItems.map((item) => item.title)}
					stageId={stageId}
				/>
			</div>

			<Divider />
		</div>
	);
}

export function CreateChecklistItemButton({
	stageId,
	...props
}: { stageId: number } & ButtonButtonProps) {
	const { data: checklistItems } = useGetStage(stageId, {
		query: {
			select: (data) => data.checklistItems,
		},
	});

	const { mutateAsync: updateStage, isPending } = useUpdateStage();

	return (
		<CreateButton
			{...props}
			disabled={!checklistItems}
			loading={isPending}
			onClick={() =>
				updateStage({
					id: stageId,
					data: {
						checklistItems: [
							...(checklistItems ?? []),
							'Новый пункт чек-листа',
						],
					},
				})
			}
		>
			Добавить пункт
		</CreateButton>
	);
}

function DeleteChecklistItemButton({
	index,
	checklistItems,
	stageId,
}: { index: number; checklistItems: string[]; stageId: number }) {
	return (
		<Button
			size="s"
			view="outlined"
			className="flex items-center justify-center"
			onClick={() =>
				NiceModal.show(DeleteStageChecklistItemDialog, {
					index,
					checklistItems,
					stageId,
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
	index,
	title: initialTitle,
	checklistItems,
	stageId,
}: {
	index: number;
	title: string;
	checklistItems: string[];
	stageId: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const { mutateAsync: updateStage } = useUpdateStage();

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: async () => {
			setIsEditing(false);
			const newItems = [...checklistItems];
			newItems[index] = title;
			await updateStage({
				id: stageId,
				data: {
					checklistItems: newItems,
				},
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
						const newItems = [...checklistItems];
						newItems[index] = title;
						await updateStage({
							id: stageId,
							data: {
								checklistItems: newItems,
							},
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
