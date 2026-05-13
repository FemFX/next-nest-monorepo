'use client';

import { useCallback, useMemo } from 'react';

import { env } from '@/lib/env';
import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowLeft,
	ArrowRight,
	Copy,
	Eye,
	Link,
	Paperclip,
	Pencil,
	TrashBin,
} from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import {
	Column,
	DataTable,
	DateColumn,
	DeadlineColumn,
	EmptyColumnSymbol,
	SelectFilter,
} from '@manage-easy/data-table';
import type { Actions, BulkActions } from '@manage-easy/data-table';
import {
	useGetTasks,
	useUpdateTask,
	useUpdateTasks,
} from '@manage-easy/sdk/hooks/tasks';
import {
	Priority,
	type TaskEntity,
	type TaskableEntity,
} from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { TasksCollectionWrapper } from '@/app-configuration/collection-wrappers/tasks-collection-wrapper';
import { PriorityColumn } from '@/app-configuration/data-table-columns/priority';
import { TaskStatusColumn } from '@/app-configuration/data-table-columns/task-status';
import { UserColumn } from '@/app-configuration/data-table-columns/user';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import {
	taskStatusOptions,
	taskStatusToNextMapper,
	taskStatusToPrevMapper,
} from '@/app-configuration/mappers/task-status';
import {
	nextTaskStatus,
	prevTaskStatus,
} from '@/app/(authenticated)/tasks/_utils';
import { useUsers } from '@/components/users-context';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { copyLink } from '@/utils/copy-link';
import { dynamicComponent } from '@/utils/dynamic-component';
import { UserFilter } from '../filters/user';

const CopyTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/copy-task').then((e) => e.CopyTaskDialog),
);
const DeleteTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-task').then(
		(e) => e.DeleteTaskDialog,
	),
);
const DeleteTasksDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-tasks').then(
		(e) => e.DeleteTasksDialog,
	),
);
const RenameTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/rename-task').then(
		(e) => e.RenameTaskDialog,
	),
);
const UpdateTaskCoverModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-task-cover').then(
		(e) => e.UpdateTaskCoverModal,
	),
);
const ChangeTasksAssigneeDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-tasks-assignee').then(
		(e) => e.ChangeTasksAssigneeDialog,
	),
);
const ChangeTasksCreatorDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-tasks-creator').then(
		(e) => e.ChangeTasksCreatorDialog,
	),
);
const ChangeTasksDeadlineDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-tasks-deadline').then(
		(e) => e.ChangeTasksDeadlineDialog,
	),
);
const ChangeTasksStatusDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-tasks-status').then(
		(e) => e.ChangeTasksStatusDialog,
	),
);

export function TasksDataTable({
	entity,
	link,
}: {
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	link?: (id: string | number) => string;
}) {
	const { users } = useUsers();
	const router = useRouter();
	const { data, isLoading } = useGetTasks(entity);

	const columns = useMemo<Column<TaskEntity>[]>(
		() => [
			{
				field: 'title',
				headerName: 'Название',
				minWidth: 300,
				getQuickFilterText: ({ value }) => value,
			},
			{
				field: 'status',
				headerName: 'Статус',
				cellRenderer: TaskStatusColumn,
				// width: 140,
				filter: SelectFilter('status', 'Статус', taskStatusOptions),
			},
			{
				field: 'priority',
				headerName: 'Приоритет',
				cellRenderer: PriorityColumn,
				// width: 160,
				filter: SelectFilter('priority', 'Приоритет', priorityOptions),
			},
			{
				field: 'creator.userId',
				headerName: 'Постановщик',
				cellRenderer: ({ data }: { data: TaskEntity }) =>
					data.creator?.userId ? (
						<UserColumn value={users[data.creator?.userId]} />
					) : undefined,
				filter: UserFilter,
			},
			{
				field: 'assignee.userId',
				headerName: 'Исполнитель',
				cellRenderer: ({ data }: { data: TaskEntity }) =>
					data.assignee?.userId ? (
						<UserColumn value={users[data.assignee?.userId]} />
					) : undefined,
				filter: UserFilter,
			},
			{
				field: 'coAssignees',
				headerName: 'Соисполнители',
				cellRenderer: ({ data }: { data: TaskEntity }) =>
					data.coAssignees.length > 0 ? (
						<div className="flex items-center gap-2">
							{data.coAssignees.map((member) => (
								<UserColumn key={member.userId} value={users[member.userId]} />
							))}
						</div>
					) : (
						EmptyColumnSymbol
					),
			},
			{
				field: 'startedAt',
				headerName: 'Дата начала',
				cellRenderer: DateColumn,
				// width: 180,
				filter: 'agDateColumnFilter',
			},
			{
				field: 'dueDate',
				headerName: 'Крайний срок',
				cellRenderer: ({ data }: { data: TaskEntity }) => (
					<DeadlineColumn
						limit={5}
						deadline={data.dueDate}
						isCompleted={data.status === 'Completed' || data.status === 'Done'}
					/>
				),
				// width: 240,
				filter: 'agDateColumnFilter',
			},
			{
				field: 'observers',
				headerName: 'Наблюдатели',
				cellRenderer: ({ data }: { data: TaskEntity }) =>
					data.observers.length > 0 ? (
						<div className="flex items-center gap-2">
							{data.observers.map((member) => (
								<UserColumn key={member.userId} value={users[member.userId]} />
							))}
						</div>
					) : (
						EmptyColumnSymbol
					),
			},
			// {
			//   field: "project",
			//   headerName: "Проект",
			//   cellRenderer: ProjectColumn,
			// },
			// Тэги
			...defaultMetaColumns,
			{
				field: 'reviewedAt',
				headerName: 'Проверена',
				cellRenderer: DateColumn,
				// width: 180,
				filter: 'agDateColumnFilter',
			},
			{
				field: 'completedAt',
				headerName: 'Завершена',
				cellRenderer: DateColumn,
				// width: 180,
				filter: 'agDateColumnFilter',
			},
		],
		[users],
	);
	const bulkActions = useTasksDataTableBulkActions();
	const actions = useTasksDataTableActions();

	return (
		<TasksCollectionWrapper
			entity={entity}
			isEmpty={!isLoading && data?.length === 0}
		>
			<DataTable
				data={data ?? []}
				columns={columns}
				bulkActions={bulkActions}
				actions={actions}
				getRowId={(params) => params.data.id.toString()}
				gridId="tasks"
				loading={isLoading}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(
							link ? link(event.data.id) : routes.task(event.data.id),
						);
					}
				}}
				// getRowClass(params) {
				// 	return params.data?.needMaterials ? 'border! border-red-500!' : '';
				// },
			/>
		</TasksCollectionWrapper>
	);
}

function useTasksDataTableBulkActions(): BulkActions<TaskEntity> {
	const ability = useAbility();
	const { mutateAsync: bulkUpdate } = useUpdateTasks();

	return useCallback(
		(selectedRows) => {
			const selectedIds = selectedRows.map((e) => e.id);
			return [
				{
					id: 'delete-tasks',
					text: 'Удалить',
					action: () =>
						NiceModal.show(DeleteTasksDialog, { taskIDs: selectedIds }),
					hidden: !ability.can('delete', 'Task'),
				},
				{
					id: 'update-tasks-status',
					text: 'Сменить статус',
					action: () =>
						NiceModal.show(ChangeTasksStatusDialog, { taskIds: selectedIds }),
					hidden: !ability.can('update', 'Task', 'status'),
				},
				{
					id: 'update-tasks-deadline',
					text: 'Сменить дедлайн',
					action: () =>
						NiceModal.show(ChangeTasksDeadlineDialog, { taskIds: selectedIds }),
					hidden: !ability.can('update', 'Task', 'deadline'),
				},
				{
					id: 'update-tasks-assignee',
					text: 'Сменить исполнителя',
					action: () =>
						NiceModal.show(ChangeTasksAssigneeDialog, { taskIds: selectedIds }),
					hidden: !ability.can('update', 'Task', 'assignee'),
				},
				{
					id: 'archive-tasks',
					text: 'Архивировать',
					action: () =>
						bulkUpdate({
							data: { ids: selectedIds, data: { isArchived: true } },
						}),
					hidden: !ability.can('update', 'Task', 'isArchive'),
				},
				{
					id: 'high-priority',
					text: 'Задать высокий приоритет',
					action: () =>
						bulkUpdate({
							data: { ids: selectedIds, data: { priority: Priority.High } },
						}),
					hidden: !ability.can('update', 'Task', 'priority'),
				},
				{
					id: 'update-tasks-creator',
					text: 'Сменить постановщика',
					action: () =>
						NiceModal.show(ChangeTasksCreatorDialog, { taskIds: selectedIds }),
					hidden: !ability.can('update', 'Task', 'creator'),
				},
				// {
				//   id: 'add-to-project',
				//   text: 'Добавить в проект',
				//   action: () =>
				//     NiceModal.show(AddTasksInProjectDialog, { taskIds: selectedIds }),
				// hidden: !ability.can('create', 'TaskEntity'), TODO
				// },
				// {
				//   id: 'update-tasks-coAssignee',
				//   text: 'Добавить меня как соисполнителя',
				// TODO
				// action: () =>
				//   bulkUpdate({ ids: selectedIds, data: { coAssigneeId: 'me' } }),
				//   hidden: !ability.can('update', 'Task', 'coAssignee'),
				// },
				// {
				//   id: 'update-tasks-observer',
				//   text: 'Добавить меня как наблюдателя',
				// TODO
				// action: () =>
				//   bulkUpdate({ ids: selectedIds, data: { observerId: 'me' } }),
				//   hidden: !ability.can('update', 'Task', 'observer'),
				// },
			];
		},
		[ability, bulkUpdate],
	);
}

function useTasksDataTableActions(): Actions<TaskEntity> {
	const ability = useAbility();
	const router = useRouter();
	const { mutateAsync: updateTask } = useUpdateTask();

	return useCallback(
		(item) => {
			const prevStatus = prevTaskStatus(item.status);
			const nextStatus = nextTaskStatus(item.status);

			return [
				{
					text: 'Открыть',
					action: () => router.push(routes.task(item.id)),
					iconStart: <Icon data={Eye} size={15} />,
				},
				{
					action: () => NiceModal.show(RenameTaskDialog, { taskId: item.id }),
					text: 'Переименовать',
					iconStart: <Icon data={Pencil} className="mr-1.5" />,
					hidden: !ability.can('update', 'Task', 'title'),
				},
				{
					action: () =>
						NiceModal.show(UpdateTaskCoverModal, { taskId: item.id }),
					text: `${item.coverId ? 'Сменить' : 'Загрузить'} обложку`,
					iconStart: <Icon data={Paperclip} className="mr-1.5" />,
					hidden: !ability.can('update', 'Task', 'coverId'),
				},
				...(nextStatus
					? [
							{
								action: () =>
									updateTask({ id: item.id, data: { status: nextStatus } }),
								text: taskStatusToNextMapper[nextStatus],
								iconStart: <Icon data={ArrowRight} className="mr-1.5" />,
								hidden: !ability.can('update', 'Task'),
							},
						]
					: []),
				...(prevStatus
					? [
							{
								action: () =>
									updateTask({ id: item.id, data: { status: prevStatus } }),
								text: taskStatusToPrevMapper[prevStatus],
								iconStart: <Icon data={ArrowLeft} className="mr-1.5" />,
								hidden: !ability.can('update', 'Task'),
							},
						]
					: []),
				{
					action: () =>
						NiceModal.show(CopyTaskDialog, {
							taskId: item.id,
							initial: {
								...item,
								assigneeId: item.assignee?.userId,
								coAssigneeIds: item.coAssignees.map((e) => e.userId),
								observerIds: item.observers.map((e) => e.userId),
							},
						}),
					text: 'Копировать',
					iconStart: <Icon data={Copy} className="mr-1.5" />,
					hidden: !ability.can('create', 'Task'),
				},
				{
					action: async () =>
						copyLink(`${env.NEXT_PUBLIC_BASE_URL}/tasks/${item.id}`),
					text: 'Копировать ссылку',
					iconStart: <Icon data={Link} className="mr-1.5" />,
				},
				{
					action: () => NiceModal.show(DeleteTaskDialog, { taskId: item.id }),
					text: 'Удалить задачу',
					iconStart: <Icon data={TrashBin} className="mr-1.5" />,
					theme: 'danger',
					hidden: !ability.can('delete', 'Task'),
				},
			];
		},
		[ability, updateTask, router],
	);
}
