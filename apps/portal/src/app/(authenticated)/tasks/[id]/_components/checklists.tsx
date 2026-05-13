import { useState } from 'react';

import { useUser } from '@/components/providers/session.provider';
import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, Plus, TrashBin } from '@gravity-ui/icons';
import {
	ArrowToggle,
	Button,
	Checkbox,
	Disclosure,
	DropdownMenu,
	Icon,
	Progress,
	Text,
	TextInput,
	Tooltip,
} from '@gravity-ui/uikit';
import {
	useCreateChecklistItem,
	useUpdateChecklistItem,
} from '@manage-easy/sdk/hooks/taskChecklistItems';
import { useUpdateTaskChecklist } from '@manage-easy/sdk/hooks/taskChecklists';
import { getTaskQueryKey } from '@manage-easy/sdk/hooks/tasks';
import type {
	TaskChecklistEntity,
	TaskChecklistItemEntity,
} from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { CheckboxItemTitle } from './checkbox-item-title';

const DeleteChecklistDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-checklist').then(
		(e) => e.DeleteChecklistDialog,
	),
);
const DeleteChecklistItemDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-checklist-item').then(
		(e) => e.DeleteChecklistItemDialog,
	),
);

export function Checklists({
	checklists,
}: {
	checklists: TaskChecklistEntity[];
}) {
	return (
		<>
			{checklists.map((checklist, idx) => (
				<Disclosure
					defaultExpanded={idx === 0}
					key={checklist.id}
					className="w-full"
				>
					<Disclosure.Summary>
						{({ id, ariaControls, expanded, onClick }) => (
							<div className="sticky top-0 z-9999999999999 flex w-full flex-col bg-white pb-1 shadow-xs">
								<div
									id={id}
									aria-controls={ariaControls}
									className="flex w-full items-center justify-between"
								>
									<div
										className="size-full cursor-pointer pt-[8px] text-lg font-semibold"
										onClick={onClick}
										onKeyDown={onClick}
									>
										<ArrowToggle
											size={16}
											direction={expanded ? 'top' : 'bottom'}
											className="mr-2"
										/>

										{checklist.title}
									</div>

									<ChecklistDropdownMenu checklist={checklist} />
								</div>
								<ChecklistProgressBar checklist={checklist} />
							</div>
						)}
					</Disclosure.Summary>
					<div className="mt-3 flex flex-col gap-3">
						{checklist.items
							.sort((a, b) => a.id - b.id)
							.map((item, idx) => (
								<div
									className="flex items-center justify-between"
									key={`${checklist.id}-${item.id}`}
								>
									<div className="flex items-center gap-2">
										<ChecklistItemCheckbox
											item={{ ...item, taskId: checklist.taskId }}
										/>
										{item.isChecked ? (
											<s className="flex gap-2 font-bold">
												<span>{idx + 1}.</span>
												<Text className="font-bold!">{item.title}</Text>
											</s>
										) : (
											<div className="flex gap-2 font-bold">
												<span>{idx + 1}.</span>
												<CheckboxItemTitle id={item.id} title={item.title} />
											</div>
										)}
									</div>
									<DeleteChecklistItemButton itemId={item.id} />
								</div>
							))}
						<CreateChecklistItemButton checklistId={checklist.id} />
					</div>
				</Disclosure>
			))}
		</>
	);
}

function ChecklistDropdownMenu({
	checklist,
}: {
	checklist: TaskChecklistEntity;
}) {
	const [selectedChecklist, setSelectedChecklist] =
		useState<TaskChecklistEntity | null>(null);
	const [title, setTitle] = useState(selectedChecklist?.title || '');
	const [isOpen, { open, close }] = useDisclosure();

	const user = useUser();

	return (
		<>
			<DropdownMenu
				switcherWrapperClassName="mr-3"
				size="l"
				popupProps={{
					placement: 'bottom-end',
				}}
				items={[
					{
						action: () => {
							setSelectedChecklist(checklist);
							setTitle(checklist.title || '');
							open();
						},
						text: 'Переименовать',
						iconStart: <Icon data={Pencil} size={16} className="mr-1.5" />,
					},
					{
						action: () =>
							NiceModal.show(DeleteChecklistDialog, {
								checklistId: checklist.id,
							}),
						text: 'Удалить',
						theme: 'danger' as const,
						iconStart: <Icon data={TrashBin} size={16} className="mr-1.5" />,
						hidden: !(user.isAdmin || user.role === 'Director'),
					},
				]}
			/>
			<DialogWrapper
				isOpen={isOpen}
				title="Переименовать чек-лист"
				onClose={close}
				size="s"
			>
				<TextInput
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					placeholder="Введите новое название"
					size="l"
				/>
				<div className="mt-3 flex items-center justify-end gap-3 pb-[10px]">
					{selectedChecklist && (
						<RenameChecklistItemButton
							title={title}
							selectedChecklistId={selectedChecklist.id}
							onSuccess={() => {
								setSelectedChecklist(null);
								close();
							}}
						/>
					)}
					<Button size="l" className="min-w-[128px]">
						Отмена
					</Button>
				</div>
			</DialogWrapper>
		</>
	);
}

function ChecklistItemCheckbox({
	item,
}: {
	item: Pick<TaskChecklistItemEntity, 'id' | 'title' | 'isChecked' | 'taskId'>;
}) {
	const [isChecked, setIsChecked] = useState(item.isChecked);
	const queryClient = useQueryClient();
	const { mutateAsync: updateCheckListItem } = useUpdateChecklistItem({
		mutation: {
			onMutate: async (newTodo) => {
				await queryClient.cancelQueries({
					queryKey: getTaskQueryKey(item.taskId),
				});

				const previousTodo = queryClient.getQueryData(
					getTaskQueryKey(item.taskId),
				);

				// queryClient.setQueryData(getTaskQueryKey(taskId), newTodo);

				return { previousTodo, newTodo };
			},
			onError: (err, newTodo, context) => {
				queryClient.setQueryData(
					getTaskQueryKey(item.taskId),
					// @ts-expect-error
					context.previousTodo,
				);
			},
			onSettled: async () => {
				await queryClient.invalidateQueries({
					queryKey: getTaskQueryKey(item.taskId),
				});
			},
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

function ChecklistProgressBar({
	checklist,
}: {
	checklist: TaskChecklistEntity;
}) {
	const checkedItems = checklist.items.filter((item) => item.isChecked).length;
	const totalItems = checklist.items.length;
	const value = totalItems === 0 ? 0 : (checkedItems / totalItems) * 100;

	return (
		<div className="mt-[8px] flex items-center gap-2 pr-4">
			<Progress value={value} className="w-full" size="xs" theme="success" />
			<Text color="secondary">
				{checkedItems}/{totalItems}
			</Text>
		</div>
	);
}

function RenameChecklistItemButton({
	title,
	selectedChecklistId,
	onSuccess,
}: {
	title: string;
	selectedChecklistId: number;
	onSuccess: () => void;
}) {
	const { mutateAsync: updateChecklistTitle } = useUpdateTaskChecklist({
		mutation: {
			onSuccess: async () => {
				onSuccess();
			},
		},
	});

	return (
		<Button
			onClick={() =>
				updateChecklistTitle({
					id: selectedChecklistId,
					data: { title },
				})
			}
			disabled={title === '' || !selectedChecklistId}
			size="l"
			view="action"
			className="min-w-[128px]"
		>
			Переименовать
		</Button>
	);
}

function CreateChecklistItemButton({ checklistId }: { checklistId: number }) {
	const { mutateAsync: createChecklistItem } = useCreateChecklistItem();

	return (
		<Button
			onClick={() =>
				createChecklistItem({
					checklistId,
					data: { title: 'Новый пункт чек-листа' },
				})
			}
			className="w-fit self-start"
			view="flat"
			size="xs"
		>
			<Icon data={Plus} size={12} className="mr-1.5" />
			Добавить пункт
		</Button>
	);
}

function DeleteChecklistItemButton({ itemId }: { itemId: number }) {
	return (
		<Button
			size="s"
			view="outlined"
			className="flex items-center justify-center"
			onClick={() => NiceModal.show(DeleteChecklistItemDialog, { itemId })}
		>
			<Tooltip content="Удалить">
				<Icon data={TrashBin} size={14} />
			</Tooltip>
		</Button>
	);
}
