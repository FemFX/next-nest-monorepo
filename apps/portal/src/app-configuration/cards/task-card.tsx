import { type ReactNode } from 'react';

import { toShortDate } from '@/lib/dayjs';
import NiceModal from '@ebay/nice-modal-react';
import {
	Archive,
	ArrowDown,
	ArrowUp,
	ArrowUpRightFromSquare,
	Calendar,
	Circle,
	CircleCheck,
	CircleExclamation,
	Comment,
	Copy,
	Link as LinkIcon,
	Paperclip,
	Pencil,
	Persons,
	TrashBin,
} from '@gravity-ui/icons';
import {
	Button,
	DropdownMenu,
	Icon,
	type IconData,
	Text,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';
import {
	Priority,
	type TaskEntity,
	type TaskMemberEntity,
	type TaskStatus,
} from '@manage-easy/sdk/types';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuSub,
	ContextMenuSubContent,
	ContextMenuSubTrigger,
	ContextMenuTrigger,
	Show,
} from '@manage-easy/ui';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ShortPriorityLabel } from '@/app-configuration/labels/priority';
import {
	TaskStatusLabelShort,
	taskStatusIconMapper,
} from '@/app-configuration/labels/task-status';
import {
	taskStatusToNextMapper,
	taskStatusToPrevMapper,
} from '@/app-configuration/mappers/task-status';
import { TaskCover } from '@/app/(authenticated)/tasks/[id]/_components/ui/task-cover';
import {
	nextTaskStatus,
	prevTaskStatus,
} from '@/app/(authenticated)/tasks/_utils';
import { TaskLabel } from '@/components/task-label';
import { AvatarStack } from '@/components/ui/avatar-stack';
import { OverflowList } from '@/components/ui/overflow-list';
import Can from '@/lib/casl/components/can';
import { env } from '@/lib/env';
import { routes } from '@/lib/routes';
import { copyLink } from '@/utils/copy-link';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { AvatarSize } from '@gravity-ui/uikit';

const MarkdownPreview = dynamicComponent(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);
const ArchiveTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/archive-task').then(
		(e) => e.ArchiveTaskDialog,
	),
);
const CopyTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/copy-task').then((e) => e.CopyTaskDialog),
);
const DelegateTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delegate-task').then(
		(e) => e.DelegateTaskDialog,
	),
);
const DeleteTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-task').then(
		(e) => e.DeleteTaskDialog,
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

export function TaskCard({
	item,
	hasBorderBottom,
	className,
	wide,
	link,
}: {
	item: TaskEntity;
	hasBorderBottom?: boolean;
	className?: string;
	wide?: boolean;
	link?: (id: string | number) => string;
}) {
	const properties = [
		{
			id: 'checkListItems',
			visible: item.totalToDoPoints > 0,
			icon: CircleCheck,
			value: `${item.doneToDoPoints}/${item.totalToDoPoints}`,
		},
		{
			id: 'attachmentCount',
			visible: item.attachmentsCount > 0,
			icon: Paperclip,
			value: item.attachmentsCount,
		},
		{
			id: 'commentCount',
			visible: item.commentsCount > 0,
			// icon: item.hasUnreadComments ? CommentDot : Comment, TODO
			icon: Comment,
			value: item.commentsCount,
		},
	];
	const visibleProperties = properties.filter((e) => e.visible);
	const members = [
		item.creator,
		...item.observers,
		...item.coAssignees,
		item.assignee,
	].filter((e) => e !== undefined);

	return (
		<ContextMenu>
			<ContextMenuTrigger>
				<TaskCardWrapper
					link={link}
					taskId={item.id}
					hasCover={!!item.coverId}
					className={cn(className, {
						// 'border-y border-red-500!': item.needMaterials,
					})}
					wide={wide}
					hasBorderBottom={hasBorderBottom}
				>
					{item.coverId &&
						(wide ? (
							<Image
								src={getStorageObjectViewUrl(item.coverId)}
								width={1920}
								height={1080}
								alt={item.title}
								className={cn('h-[200px] object-contain object-center w-fit')}
							/>
						) : (
							<div className="overflow-hidden">
								<TaskCover title={item.title} coverId={item.coverId} />
							</div>
						))}

					<div className="flex w-full flex-col gap-[12px]">
						<Show when={item.labels.length > 0}>
							<OverflowList
								className={cn('flex flex-wrap items-center gap-2', {
									'px-[20px]': !!item.coverId,
								})}
								items={item.labels ?? []}
								overflowRenderer={(items) => (
									<DropdownMenu
										onSwitcherClick={(e) => e.stopPropagation()}
										items={items.map((item) => ({
											className: 'mt-1',
											action: () => {},
											text: (
												<TaskLabel
													key={item.id}
													color={item.color}
													title={item.title}
												/>
											),
										}))}
										renderSwitcher={(props) => (
											<Button
												size="s"
												className="g-avatarStack__moreButton"
												{...props}
											>
												+ {items.length}
											</Button>
										)}
									/>
								)}
								itemRenderer={(label) => (
									<TaskLabel
										key={label.id}
										color={label.color}
										title={label.title}
									/>
								)}
							/>
						</Show>

						<div
							className={cn('flex w-full items-center gap-[12px]', {
								'px-[20px]': !!item.coverId,
							})}
						>
							<Text className="font-semibold! truncate" variant="subheader-2">
								{item.title}
							</Text>
							<ShortPriorityLabel className="flex-none" value={item.priority} />
						</div>

						{item.description ? (
							<div
								className={cn('line-clamp-5', {
									'px-[20px]': !!item.coverId,
								})}
							>
								<MarkdownPreview value={item.description} />
							</div>
						) : null}
						<Show when={members.length > 0 || visibleProperties.length > 0}>
							<div
								className={cn('flex items-center justify-between gap-[16px]', {
									'px-[20px]': !!item.coverId,
								})}
							>
								<TaskMembers wide={wide} members={members} />
								<TaskProperties>
									{visibleProperties.map((e) => (
										<TaskProperty key={e.id} icon={e.icon} value={e.value} />
									))}
									{item.dueDate && (
										<TaskDueDate dueDate={new Date(item.dueDate)} />
									)}
								</TaskProperties>
							</div>
						</Show>
					</div>
				</TaskCardWrapper>
			</ContextMenuTrigger>
			<TaskContextMenuContent
				link={link}
				task={item}
				taskId={item.id}
				taskPriority={item.priority}
				taskStatus={item.status}
				hasCover={!!item.coverId}
			/>
		</ContextMenu>
	);
}

export function TaskCardLine({
	item,
	noBorderBottom,
	className,
	wide,
	link,
}: {
	item: TaskEntity;
	noBorderBottom?: boolean;
	className?: string;
	wide?: boolean;
	link?: (id: string | number) => string;
}) {
	const properties = [
		{
			id: 'checkListItems',
			visible: item.totalToDoPoints > 0,
			icon: CircleCheck,
			value: `${item.doneToDoPoints}/${item.totalToDoPoints}`,
		},
		{
			id: 'attachmentCount',
			visible: item.attachmentsCount > 0,
			icon: Paperclip,
			value: item.attachmentsCount,
		},
		{
			id: 'commentCount',
			visible: item.commentsCount > 0,
			// icon: item.hasUnreadComments ? CommentDot : Comment, TODO
			icon: Comment,
			value: item.commentsCount,
		},
	];
	const visibleProperties = properties.filter((e) => e.visible);
	const members = [
		item.creator,
		...item.observers,
		...item.coAssignees,
		item.assignee,
	].filter((e) => e !== undefined);

	return (
		<ContextMenu>
			<ContextMenuTrigger>
				<TaskCardLineWrapper
					link={link}
					taskId={item.id}
					className={className}
					noBorderBottom={noBorderBottom}
				>
					<div className="flex h-[40px] items-center justify-between gap-2">
						<div className="flex items-center gap-2">
							<TaskStatusLabelShort value={item.status} />
							<Text className="font-medium! truncate" variant="subheader-1">
								{item.title}
							</Text>
							{item.priority !== Priority.Normal && (
								<ShortPriorityLabel
									className="flex-none"
									value={item.priority}
								/>
							)}
						</div>

						<div className="flex items-center gap-[16px]">
							<Show when={item.labels.length > 0}>
								<OverflowList
									className="flex flex-wrap items-center gap-2"
									items={item.labels ?? []}
									overflowRenderer={(items) => (
										<DropdownMenu
											onSwitcherClick={(e) => e.stopPropagation()}
											items={items.map((item) => ({
												className: 'mt-1',
												action: () => {},
												text: (
													<TaskLabel
														key={item.id}
														color={item.color}
														title={item.title}
													/>
												),
											}))}
											renderSwitcher={(props) => (
												<Button
													size="s"
													className="g-avatarStack__moreButton"
													{...props}
												>
													+ {items.length}
												</Button>
											)}
										/>
									)}
									itemRenderer={(label) => (
										<TaskLabel
											key={label.id}
											color={label.color}
											title={label.title}
										/>
									)}
								/>
							</Show>
							<Show when={members.length > 0 || visibleProperties.length > 0}>
								<TaskMembers wide={wide} members={members} size="2xs" />
							</Show>
							<Show when={visibleProperties.length > 0}>
								<TaskProperties>
									{visibleProperties.map((e) => (
										<TaskProperty key={e.id} icon={e.icon} value={e.value} />
									))}
								</TaskProperties>
							</Show>
							{item.dueDate && <TaskDueDate dueDate={new Date(item.dueDate)} />}
						</div>
					</div>
				</TaskCardLineWrapper>
			</ContextMenuTrigger>
			<TaskContextMenuContent
				task={item}
				taskId={item.id}
				taskPriority={item.priority}
				taskStatus={item.status}
				hasCover={!!item.coverId}
			/>
		</ContextMenu>
	);
}

function TaskCardLineWrapper({
	children,
	className,
	taskId,
	noBorderBottom,
	link,
}: {
	children: ReactNode;
	className?: string;
	taskId: number;
	noBorderBottom?: boolean;
	link?: (id: string | number) => string;
}) {
	const router = useRouter();

	function onClick() {
		router.push(link ? link(taskId) : routes.task(taskId));
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onClick();
		}
	};

	return (
		<div
			className={cn(
				'cursor-pointer transition hover:bg-[var(--g-color-private-black-50-solid)] px-[16px]',
				{
					'border-b border-black/10': !noBorderBottom,
				},
				className,
			)}
			onClick={onClick}
			onKeyDown={handleKeyDown}
		>
			{children}
		</div>
	);
}

function TaskCardWrapper({
	children,
	hasBorderBottom,
	className,
	taskId,
	wide,
	hasCover,
	link,
}: {
	children: ReactNode;
	hasBorderBottom?: boolean;
	className?: string;
	wide?: boolean;
	taskId: number;
	hasCover: boolean;
	link?: (id: string | number) => string;
}) {
	const router = useRouter();

	function onClick() {
		router.push(link ? link(taskId) : routes.task(taskId));
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onClick();
		}
	};

	return (
		<div
			className={cn(
				'flex cursor-pointer gap-[12px] overflow-hidden bg-[var(--g-color-private-white-1000-solid)] transition hover:bg-[var(--g-color-private-black-50-solid)]',
				{
					'border-b border-black/10': hasBorderBottom,
					'p-[20px]': !hasCover,
					'pb-[20px]': hasCover && !wide,
					'flex-col': !wide,
					'pl-0!': hasCover && wide,
					'items-center': wide,
				},
				className,
			)}
			onClick={onClick}
			onKeyDown={handleKeyDown}
		>
			{children}
		</div>
	);
}

function TaskProperties({ children }: { children: ReactNode }) {
	return <div className="flex items-center gap-[16px]">{children}</div>;
}
function getDaysUntilDeadline(dueDate: Date | string | null): number | null {
	if (!dueDate) return null;

	const parsedDueDate =
		typeof dueDate === 'string' ? new Date(dueDate) : dueDate;

	if (Number.isNaN(parsedDueDate.getTime())) {
		throw new Error();
	}

	const today = new Date();

	const todayWithoutTime = new Date(
		today.getFullYear(),
		today.getMonth(),
		today.getDate(),
	);
	const dueDateWithoutTime = new Date(
		parsedDueDate.getFullYear(),
		parsedDueDate.getMonth(),
		parsedDueDate.getDate(),
	);

	const msInDay = 24 * 60 * 60 * 1000;
	const daysDiff = Math.ceil(
		(dueDateWithoutTime.getTime() - todayWithoutTime.getTime()) / msInDay,
	);

	return daysDiff;
}
function TaskDueDate({ dueDate }: { dueDate: Date }) {
	const daysUntilDeadline = getDaysUntilDeadline(dueDate);
	// const daysUntilDeadline = dueDate
	// 	? Math.max(
	// 		0,
	// 		Math.ceil(
	// 			(new Date(dueDate).getTime() - new Date().getTime()) /
	// 				(1000 * 60 * 60 * 24),
	// 		),
	// 	)
	// : null;

	const deadlineColor = {
		'text-yellow-500!':
			daysUntilDeadline && daysUntilDeadline <= 2 && daysUntilDeadline > 1,
		'text-rose-500!': daysUntilDeadline != null && daysUntilDeadline <= 1,
		'text-[#828282]!': daysUntilDeadline && daysUntilDeadline > 2,
	};

	return (
		<div className="flex items-center gap-[4px]">
			<Icon className={cn(deadlineColor)} data={Calendar} size={16} />
			<div className={cn('text-[12px] font-semibold', deadlineColor)}>
				{dueDate ? toShortDate(dueDate) : ''}
			</div>
		</div>
	);
}

function TaskProperty({
	value,
	icon,
}: {
	value: string | number;
	icon: IconData;
}) {
	return (
		<div className="flex items-center gap-[4px]">
			<Icon className="text-[#828282]!" data={icon} size={16} />
			<div className="text-[12px] font-semibold text-[#828282]">{value}</div>
		</div>
	);
}

export function TaskMembers({
	members,
	wide,
	size,
	className,
}: {
	members: TaskMemberEntity[];
	wide?: boolean;
	size?: AvatarSize;
	className?: string;
}) {
	if (members.length === 0) {
		return null;
	}

	return (
		<div
			className={className}
			onClick={(e) => e.stopPropagation()}
			onKeyDown={(e) => e.stopPropagation()}
		>
			<AvatarStack
				wide={wide}
				avatarProps={{ size: size ?? 's' }}
				displayCount={2}
				items={members.map((member) => ({
					id: member.userId,
					// image: member.user.avatarId || undefined,
					// name: member.user.displayName,
				}))}
			/>
		</div>
	);
}

function TaskContextMenuContent({
	taskId,
	hasCover,
	taskPriority,
	taskStatus,
	task: initial,
	link,
}: {
	taskId: number;
	hasCover: boolean;
	taskPriority: Priority;
	taskStatus: TaskStatus;
	task: TaskEntity;
	link?: (id: string | number) => string;
}) {
	const { mutateAsync: updateTask } = useUpdateTask();

	const prevStatus = prevTaskStatus(taskStatus);
	const nextStatus = nextTaskStatus(taskStatus);

	return (
		<ContextMenuContent className="z-999999">
			<ContextMenuItem>
				<Link
					href={link ? link(taskId) : routes.task(taskId)}
					target="_blank"
					className="flex items-center"
					prefetch={false}
				>
					<Icon className="mr-1.5" data={ArrowUpRightFromSquare} />
					Открыть в новой вкладке
				</Link>
			</ContextMenuItem>
			<ContextMenuItem
				onClick={() =>
					copyLink(
						`${env.NEXT_PUBLIC_BASE_URL}${link ? link(taskId) : routes.task(taskId)}`,
					)
				}
			>
				<Icon className="mr-1.5" data={LinkIcon} />
				Копировать ссылку
			</ContextMenuItem>
			<ContextMenuSeparator />
			<Can I="update" a="Task" field="title">
				<ContextMenuItem
					onClick={() => NiceModal.show(RenameTaskDialog, { taskId })}
				>
					<Icon className="mr-1.5" data={Pencil} />
					Переименовать
				</ContextMenuItem>
			</Can>
			<Can I="update" a="Task" field="coverId">
				<ContextMenuItem
					onClick={() => NiceModal.show(UpdateTaskCoverModal, { taskId })}
				>
					<Icon className="mr-1.5" data={Paperclip} />
					{hasCover ? 'Сменить' : 'Загрузить'} обложку
				</ContextMenuItem>
			</Can>
			{nextStatus && (
				<Can I="update" a="Task">
					<ContextMenuItem
						onClick={() =>
							updateTask({ id: taskId, data: { status: nextStatus } })
						}
					>
						{taskStatusIconMapper('m')[nextStatus]}
						<span className="ml-1.5">{taskStatusToNextMapper[nextStatus]}</span>
					</ContextMenuItem>
				</Can>
			)}
			{prevStatus && (
				<Can I="update" a="Task">
					<ContextMenuItem
						onClick={() =>
							updateTask({ id: taskId, data: { status: prevStatus } })
						}
					>
						{taskStatusIconMapper('m')[prevStatus]}
						<span className="ml-1.5">{taskStatusToPrevMapper[prevStatus]}</span>
					</ContextMenuItem>
				</Can>
			)}
			<ContextMenuItem
				onClick={() =>
					NiceModal.show(CopyTaskDialog, {
						taskId: taskId,
						initial: {
							...initial,
							assigneeId: initial.assignee?.userId,
							coAssigneeIds: initial.coAssignees.map((e) => e.userId),
							observerIds: initial.observers.map((e) => e.userId),
						},
					})
				}
			>
				<Icon className="mr-1.5" data={Copy} />
				Копировать задачу
			</ContextMenuItem>
			<Can I="update" a="Task" field="priority">
				<ContextMenuSub>
					<ContextMenuSubTrigger>
						<Icon className="mr-1.5" data={CircleExclamation} />
						Приоритет
					</ContextMenuSubTrigger>
					<ContextMenuSubContent className="w-48">
						<ContextMenuItem
							onClick={() =>
								updateTask({ id: taskId, data: { priority: Priority.High } })
							}
							disabled={taskPriority === Priority.High}
						>
							<Icon className="mr-1.5" data={ArrowUp} />
							Высокий
						</ContextMenuItem>
						<ContextMenuSeparator />
						<ContextMenuItem
							onClick={() =>
								updateTask({ id: taskId, data: { priority: Priority.Normal } })
							}
							disabled={taskPriority === Priority.Normal}
						>
							<Icon className="mr-1.5" data={Circle} />
							Нормальный
						</ContextMenuItem>
						<ContextMenuSeparator />
						<ContextMenuItem
							onClick={() =>
								updateTask({ id: taskId, data: { priority: Priority.Low } })
							}
							disabled={taskPriority === Priority.Low}
						>
							<Icon className="mr-1.5" data={ArrowDown} />
							Нормальный
						</ContextMenuItem>
					</ContextMenuSubContent>
				</ContextMenuSub>
			</Can>
			<Can I="update" a="Task" field="isArchived">
				<ContextMenuItem
					onClick={() =>
						NiceModal.show(ArchiveTaskDialog, {
							taskId,
							isArchived: initial.isArchived,
						})
					}
				>
					<Icon className="mr-1.5" data={Archive} />
					{!initial.isArchived ? 'Архивировать' : 'Разархивировать'}
				</ContextMenuItem>
			</Can>
			<Can I="delegate" a="Task">
				<ContextMenuItem
					onClick={() => NiceModal.show(DelegateTaskDialog, { taskId })}
				>
					<Icon className="mr-1.5" data={Persons} />
					Делегировать
				</ContextMenuItem>
			</Can>
			<Can I="delete" a="Task">
				<ContextMenuSeparator />
				<ContextMenuItem
					onClick={() => NiceModal.show(DeleteTaskDialog, { taskId })}
					className="text-red-500"
				>
					<Icon className="mr-1.5" data={TrashBin} />
					Удалить задачу
				</ContextMenuItem>
			</Can>
		</ContextMenuContent>
	);
}
