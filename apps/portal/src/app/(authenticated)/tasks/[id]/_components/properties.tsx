'use client';

import { useCallback, useEffect, useState } from 'react';

import NiceModal from '@ebay/nice-modal-react';
import { EllipsisVertical, Picture, Plus, TrashBin } from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';
import { DatePickerEditableField } from '@manage-easy/editable-fields';
import { SelectEditableField } from '@manage-easy/editable-fields';
import { TextAreaEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import { useGetTask, useUpdateTask } from '@manage-easy/sdk/hooks/tasks';
import { useGetTaskEntities } from '@manage-easy/sdk/hooks/tasksEntities';
import {
	type TaskEntity,
	TaskMemberRole,
	TaskableEntity,
} from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';

import { TaskMembers } from '@/app-configuration/cards/task-card';
import {
	UserSelect,
	UsersSelect,
} from '@/app-configuration/form-controls/user';
import { PriorityLabel } from '@/app-configuration/labels/priority';
import { TaskStatusLabel } from '@/app-configuration/labels/task-status';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { Link } from '@/components/ui/link';
import { PersonaLabel } from '@/components/ui/persona-label';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import { DefinitionList } from '@gravity-ui/uikit';
import {
	useCreateTaskMember,
	useDeleteTaskMember,
} from '@manage-easy/sdk/hooks/taskMembers';
import { formatDateDefault } from '@manage-easy/utils';
import { TaskStatusSelect } from './task-status';
import { TaskCover } from './ui/task-cover';

const CreateContactTaskModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-contact-task').then(
		(e) => e.CreateContactTaskModal,
	),
);
const CreateProjectTaskModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-task').then(
		(e) => e.CreateProjectTaskModal,
	),
);
const DeleteTaskCoverDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-task-cover').then(
		(e) => e.DeleteTaskCoverDialog,
	),
);
const DeleteTaskEntityDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-task-entity').then(
		(e) => e.DeleteTaskEntityDialog,
	),
);

type FormState = Pick<
	TaskEntity,
	'status' | 'priority' | 'dueDate' | 'rejectReason'
>;

export function TaskInfo({ taskId }: { taskId: number }) {
	const { data } = useGetTask(taskId, {
		query: {
			select: (data) => ({
				status: data.status,
				priority: data.priority,
				dueDate: data.dueDate,
				rejectReason: data.rejectReason,
			}),
		},
	});
	const ability = useAbility();
	const { mutateAsync: updateTask, isPending } = useUpdateTask();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateTask({
				id: taskId,
				data: {
					dueDate: values.dueDate,
					priority: values.priority,
					rejectReason: values.rejectReason,
					status: values.status,
				},
			});
		},
		[taskId, updateTask],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			responsive
			nameMaxWidth={160}
			items={[
				{
					name: 'Статус',
					content: ability.can('update', 'Task', 'status') ? (
						<TaskStatusSelect status={data.status} taskId={taskId} size="m" />
					) : (
						<TaskStatusLabel value={data.status} size="m" />
					),
					paths: ['status'],
				},
				{
					name: 'Приоритет',
					content: data.priority ? (
						<PriorityLabel value={data.priority} />
					) : undefined,
					form: ability.can('update', 'Task', 'priority') ? (
						<SelectEditableField<FormState>
							path="priority"
							options={priorityOptions}
						/>
					) : undefined,
					paths: ['priority'],
				},
				{
					name: 'Дедлайн',
					content: data.dueDate ? formatDateDefault(data.dueDate) : undefined,
					form: ability.can('update', 'Task', 'dueDate') ? (
						<DatePickerEditableField<FormState> path="dueDate" />
					) : undefined,
					paths: ['dueDate'],
				},
				{
					name: 'Причина возврата',
					content: data.rejectReason,
					form: ability.can('update', 'Task', 'rejectReason') ? (
						<TextAreaEditableField<FormState> path="rejectReason" />
					) : undefined,
					paths: ['rejectReason'],
					hidden: !data.rejectReason,
				},
				{ name: 'ID задачи', content: taskId },
			]}
		/>
	);
}

export function TaskCoverSection({ taskId }: { taskId: number }) {
	const { data } = useGetTask(taskId, {
		query: {
			select: (data) => ({
				title: data.title,
				coverId: data.coverId,
			}),
		},
	});
	const [isOpen, { open, close }] = useDisclosure();
	const { mutateAsync: updateTask } = useUpdateTask();
	const ability = useAbility();

	if (!data?.coverId) {
		return null;
	}

	return (
		<>
			<div className="relative mb-4 overflow-hidden rounded-[16px]">
				<TaskCover title={data.title} coverId={data.coverId} />
				<DropdownMenu
					size="m"
					switcherWrapperClassName="absolute right-[20px] top-[20px] z-10"
					items={[
						{
							text: 'Заменить',
							iconStart: <Icon data={Picture} size={15} />,
							action: () => open(),
							hidden: !ability.can('update', 'Task'),
						},
						{
							text: 'Удалить',
							iconStart: <Icon data={TrashBin} size={15} />,
							theme: 'danger' as const,
							action: () => NiceModal.show(DeleteTaskCoverDialog, { taskId }),
							hidden: !ability.can('update', 'Task'),
							disabled: !data.coverId,
						},
					]}
					renderSwitcher={(props) => (
						<Button {...props} size="m">
							<Icon data={EllipsisVertical} size={16} />
						</Button>
					)}
				/>
			</div>
			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				options={{ multiply: false, accept: { 'image/*': [] } }}
				onSuccess={async (objects) => {
					await updateTask({
						id: taskId,
						data: {
							coverId: objects[0].id,
						},
					});
				}}
			/>
		</>
	);
}

export function TaskMembersSection({ taskId }: { taskId: number }) {
	const { data } = useGetTask(taskId);

	const [assigneeId, setAssigneeId] = useState(data?.assignee?.userId ?? null);
	const [creatorId, setCreatorId] = useState(data?.creator?.userId ?? null);
	const [coAssigneeIds, setCoAssigneeIds] = useState(
		data?.coAssignees.map((e) => e.userId) ?? [],
	);
	const [observerIds, setObserverIds] = useState(
		data?.observers.map((e) => e.userId) ?? [],
	);

	useEffect(() => {
		if (data) {
			setAssigneeId(data.assignee?.userId ?? null);
			setCreatorId(data.creator?.userId ?? null);
			setCoAssigneeIds(data.coAssignees.map((e) => e.userId));
			setObserverIds(data.observers.map((e) => e.userId));
		}
	}, [data]);

	const ability = useAbility();
	const { mutateAsync: createTaskMember, isPending: creatingTaskMember } =
		useCreateTaskMember();
	const { mutateAsync: deleteTaskMember, isPending: deletingTaskMember } =
		useDeleteTaskMember();

	const onSave = useCallback(async () => {
		if (data) {
			// Update assignee
			if (assigneeId !== data.assignee?.userId) {
				if (assigneeId) {
					await createTaskMember({
						taskId,
						data: {
							userId: assigneeId,
							role: TaskMemberRole.Assignee,
						},
					});
				} else if (data.assignee) {
					await deleteTaskMember({ taskId, userId: data.assignee.userId });
				}
			}

			// Update co-assignees
			const currentCoAssigneeIds = data.coAssignees.map((e) => e.userId);
			const toAddCoAssignees = coAssigneeIds.filter(
				(id) => !currentCoAssigneeIds.includes(id),
			);
			const toRemoveCoAssignees = currentCoAssigneeIds.filter(
				(id) => !coAssigneeIds.includes(id),
			);

			await Promise.all(
				toAddCoAssignees.map((id) =>
					createTaskMember({
						taskId,
						data: {
							userId: id,
							role: TaskMemberRole.CoAssignee,
						},
					}),
				),
			);
			await Promise.all(
				toRemoveCoAssignees.map((id) =>
					deleteTaskMember({ taskId, userId: id }),
				),
			);

			// Update observers
			const currentObserverIds = data.observers.map((e) => e.userId);
			const toAddObservers = observerIds.filter(
				(id) => !currentObserverIds.includes(id),
			);
			const toRemoveObservers = currentObserverIds.filter(
				(id) => !observerIds.includes(id),
			);

			await Promise.all(
				toAddObservers.map((id) =>
					createTaskMember({
						taskId,
						data: { userId: id, role: TaskMemberRole.Observer },
					}),
				),
			);
			await Promise.all(
				toRemoveObservers.map((id) => deleteTaskMember({ taskId, userId: id })),
			);

			// Update creator
			if (creatorId !== data.creator?.userId) {
				if (creatorId) {
					await createTaskMember({
						taskId,
						data: { userId: creatorId, role: TaskMemberRole.Creator },
					});
				} else if (data.creator) {
					await deleteTaskMember({ taskId, userId: data.creator.userId });
				}
			}
		}
	}, [
		createTaskMember,
		deleteTaskMember,
		data,
		assigneeId,
		coAssigneeIds,
		creatorId,
		observerIds,
		taskId,
	]);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			entity={data}
			onSave={onSave}
			isLoading={creatingTaskMember || deletingTaskMember}
			responsive
			nameMaxWidth={170}
			items={[
				{
					name: 'Исполнитель',
					content: data.assignee ? (
						<PersonaLabel
							id={data.assignee.userId}
							// name={data.assignee.user.displayName}
							// avatar={data.assignee.user.avatarId || undefined}
						/>
					) : undefined,
					form: ability.can('update', 'Task', 'assignee') ? (
						<UserSelect
							hasClear
							excludeIDs={
								[
									creatorId,
									...(coAssigneeIds ?? []),
									...(observerIds ?? []),
								].filter(Boolean) as number[]
							}
							size="l"
							width="max"
							name="assigneeId"
							value={assigneeId}
							onUpdate={setAssigneeId}
						/>
					) : undefined,
				},
				{
					name: 'Соисполнители',
					content:
						data.coAssignees.length > 0 ? (
							<TaskMembers members={data.coAssignees} />
						) : undefined,
					form: ability.can('update', 'Task', 'coAssignees') ? (
						<UsersSelect
							width="max"
							size="l"
							name="coAssigneeIds"
							value={coAssigneeIds ?? []}
							onUpdate={setCoAssigneeIds}
							excludeIDs={
								[creatorId, assigneeId, ...(observerIds ?? [])].filter(
									Boolean,
								) as number[]
							}
						/>
					) : undefined,
				},
				{
					name: 'Наблюдатели',
					content:
						data.observers.length > 0 ? (
							<TaskMembers members={data.observers} />
						) : undefined,
					form: ability.can('update', 'Task', 'observerIds') ? (
						<UsersSelect
							width="max"
							size="l"
							name="observerIds"
							value={observerIds ?? []}
							onUpdate={setObserverIds}
							excludeIDs={
								[creatorId, assigneeId, ...(coAssigneeIds ?? [])].filter(
									Boolean,
								) as number[]
							}
						/>
					) : undefined,
				},
				{
					name: 'Постановщик',
					content: data.creator ? (
						<PersonaLabel
							id={data.creator.userId}
							// name={data.creator.user.displayName}
						/>
					) : undefined,
					form: ability.can('update', 'Task', 'creatorId') ? (
						<UserSelect
							hasClear
							size="l"
							width="max"
							name="creatorId"
							value={creatorId}
							onUpdate={setCreatorId}
							excludeIDs={
								[
									assigneeId,
									...(coAssigneeIds ?? []),
									...(observerIds ?? []),
								].filter(Boolean) as number[]
							}
						/>
					) : undefined,
				},
			]}
		/>
	);
}

export function AddTaskEntityButton({ taskId }: { taskId: number }) {
	return (
		<DropdownMenu
			switcherWrapperClassName="flex items-center"
			defaultSwitcherClassName="flex items-center"
			icon={<Plus />}
			items={[
				{
					action: () => NiceModal.show(CreateProjectTaskModal, { taskId }),
					text: 'Проект',
				},
				{
					action: () => NiceModal.show(CreateContactTaskModal, { taskId }),
					text: 'Контакт',
				},
			]}
		/>
	);
}

export function TaskLifeCycle({ taskId }: { taskId: number }) {
	const { data } = useGetTask(taskId, {
		query: {
			select: (data) => ({
				rejectCount: data.rejectCount,
				startedAt: data.startedAt,
				completedAt: data.completedAt,
				reviewedAt: data.reviewedAt,
				createdAt: data.createdAt,
				updatedAt: data.updatedAt,
			}),
		},
	});

	if (!data) {
		return null;
	}

	return (
		<DefinitionList responsive nameMaxWidth={170}>
			{[
				{
					name: 'Количество возвратов',
					content: data.rejectCount ?? undefined,
					hidden: data.rejectCount === 0,
				},
				{
					name: 'Начата',
					content: formatDateDefault(data.startedAt),
					hidden: !data.startedAt,
				},
				{
					name: 'Завершена',
					content: formatDateDefault(data.completedAt),
					hidden: !data.completedAt,
				},
				{
					name: 'Проверена',
					content: formatDateDefault(data.reviewedAt),
					hidden: !data.reviewedAt,
				},
				{
					name: 'Создана',
					content: formatDateDefault(data.createdAt),
					contentTitle: data.createdAt
						? formatDateDefault(data.createdAt)
						: undefined,
				},
				{
					name: 'Изменена',
					content: data.updatedAt
						? formatDateDefault(data.updatedAt)
						: undefined,
					contentTitle: data.updatedAt
						? formatDateDefault(data.updatedAt)
						: undefined,
				},
			]
				.filter((e) => !e.hidden)
				.map((e, i) => (
					<DefinitionList.Item key={i} {...e} />
				))}
		</DefinitionList>
	);
}

export function TaskEntities({ taskId }: { taskId: number }) {
	const { data: entities } = useGetTaskEntities(taskId);

	return (
		<div className="flex flex-col gap-1.5">
			{entities?.map((e) => (
				<div
					key={`${e.entityType}_${e.entityId}`}
					className="flex cursor-pointer items-center gap-1.5"
				>
					<Link
						target="_blank"
						href={`/${mapEntityTypeToLink[e.entityType]}/${e.entityId}`}
					>
						{mapEntityTypeToTitle[e.entityType]} &quot;{e.entityTitle}
						&quot;
					</Link>
					<Button
						onClick={() =>
							NiceModal.show(DeleteTaskEntityDialog, {
								taskId,
								entityId: e.entityId,
								entityType: e.entityType,
							})
						}
						view="flat-danger"
					>
						<Icon data={TrashBin} size={14} />
					</Button>
				</div>
			))}
		</div>
	);
}
// TODO
const mapEntityTypeToLink: Record<TaskableEntity, string> = {
	[TaskableEntity.Project]: 'projects',
	[TaskableEntity.Contact]: 'contacts',
	[TaskableEntity.ArchitecturalProject]: 'architectural-projects',
	[TaskableEntity.ProjectIssue]: 'project-issues',
	[TaskableEntity.ProjectReport]: 'project-reports',
};
const mapEntityTypeToTitle: Record<TaskableEntity, string> = {
	[TaskableEntity.Project]: 'Проект ',
	[TaskableEntity.Contact]: 'Контакт ',
	[TaskableEntity.ArchitecturalProject]: 'Архитектурный проект ',
	[TaskableEntity.ProjectIssue]: 'Проблема ',
	[TaskableEntity.ProjectReport]: 'Отчет по проекту ',
};
