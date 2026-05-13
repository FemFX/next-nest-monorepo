'use client';
import { RefObject, useEffect, useRef, useState } from 'react';

import { WorkChecklistsCollectionWrapper } from '@/app-configuration/collection-wrappers/work-checklists-collection-wrapper';
import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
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
import { useGetWork, useUpdateWork } from '@manage-easy/sdk/hooks/works';

const DeleteWorkChecklistItemDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-work-checklist-item').then(
		(e) => e.DeleteWorkChecklistItemDialog,
	),
);

export function WorkChecklists({
	workId,
}: {
	workId: number;
}) {
	const { data: checklistItems } = useGetWork(workId, {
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
	const { mutateAsync: updateWork } = useUpdateWork();

	const handleDragEnd = async (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over || active.id === over.id) return;

		const oldIndex = localItems.findIndex((item) => item.id === active.id);
		const newIndex = localItems.findIndex((item) => item.id === over.id);
		if (oldIndex === -1 || newIndex === -1) return;

		const newItems = arrayMove(localItems, oldIndex, newIndex);
		setLocalItems(newItems);

		try {
			await updateWork({
				id: workId,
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
		<WorkChecklistsCollectionWrapper
			isEmpty={checklistItems?.length === 0}
			borderNone
			workId={workId}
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
						<div className="flex w-full flex-col">
							{localItems?.map((item, index) => (
								<SortableChecklistItem
									key={item.id}
									index={index}
									item={item}
									checklistItems={localItems}
									workId={workId}
								/>
							))}
						</div>
						<div>
							<CreateChecklistItemButton
								view="outlined-action"
								size="m"
								workId={workId}
							/>
						</div>
					</div>
				</SortableContext>
			</DndContext>
		</WorkChecklistsCollectionWrapper>
	);
}

export function SortableChecklistItem({
	index,
	item,
	checklistItems,
	workId,
}: {
	index: number;
	item: { id: string; title: string };
	checklistItems: { id: string; title: string }[];
	workId: number;
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({ id: item.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div className="w-full hover:bg-black/10">
			<div
				ref={setNodeRef}
				style={style}
				className="flex w-full items-center justify-between gap-2"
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
							workId={workId}
						/>
					</div>
				</div>
				<DeleteChecklistItemButton
					index={index}
					checklistItems={checklistItems.map((item) => item.title)}
					workId={workId}
				/>
			</div>

			<Divider />
		</div>
	);
}

export function CreateChecklistItemButton({
	workId,
	...props
}: { workId: number } & ButtonButtonProps) {
	const { data: checklistItems } = useGetWork(workId, {
		query: {
			select: (data) => data.checklistItems,
		},
	});

	const { mutateAsync: updateWork, isPending } = useUpdateWork();

	return (
		<CreateButton
			{...props}
			disabled={!checklistItems}
			onClick={() =>
				updateWork({
					id: workId,
					data: {
						checklistItems: [
							...(checklistItems ?? []),
							'Новый пункт чек-листа',
						],
					},
				})
			}
			loading={isPending}
		>
			Добавить пункт
		</CreateButton>
	);
}

function DeleteChecklistItemButton({
	index,
	workId,
	checklistItems,
}: {
	index: number;
	workId: number;
	checklistItems: string[];
}) {
	return (
		<Button
			size="s"
			view="outlined"
			className="flex items-center justify-center"
			onClick={() =>
				NiceModal.show(DeleteWorkChecklistItemDialog, {
					index,
					checklistItems,
					workId,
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
	workId,
	checklistItems,
}: {
	index: number;
	title: string;
	workId: number;
	checklistItems: string[];
}) {
	const ref = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const spanRef = useRef<HTMLSpanElement>(null);
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const { mutateAsync: updateWork } = useUpdateWork();

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: async () => {
			setIsEditing(false);
			const newItems = [...checklistItems];
			newItems[index] = title;
			await updateWork({
				id: workId,
				data: { checklistItems: newItems },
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
						await updateWork({
							id: workId,
							data: { checklistItems: newItems },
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
