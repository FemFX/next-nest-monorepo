import { Icon, Select, type SelectSize } from '@gravity-ui/uikit';
import { TaskMemberRole, TaskStatus } from '@manage-easy/sdk/types';

import { useUser } from '@/components/providers/session.provider';

import {
	TaskStatusLabel,
	taskStatusIconMapper,
	taskThemeMapper,
} from '@/app-configuration/labels/task-status';
import { ChevronDown } from '@gravity-ui/icons';
import { useUpdateStatus } from './hooks/use-update-status';

export function TaskStatusSelect({
	status,
	userRole,
	taskId,
	size = 'l',
}: {
	taskId: number;
	status: TaskStatus;
	userRole?: TaskMemberRole;
	size?: SelectSize;
}) {
	const user = useUser();
	const { updateTaskStatus, isLoading } = useUpdateStatus(taskId);

	return (
		<Select
			value={[status]}
			size={size}
			loading={isLoading}
			renderOption={(opt) => {
				return (
					<div
						className={`w-full!  px-1! g-label g-label_size_s g-label_theme_${taskThemeMapper[opt.value as TaskStatus]} flex items-center gap-1.5`}
					>
						{taskStatusIconMapper('s')[opt.value as TaskStatus]}
						{opt.content}
					</div>
				);
			}}
			controlClassName="border-none! g-label px-0! g-label_size_s pe-0! scroll-pe-0!"
			renderControl={({ triggerProps, ref }) => (
				<div
					// @ts-ignore
					ref={ref}
					className="relative h-10 justify-between py-0"
				>
					<div
						{...triggerProps}
						className="size-full box-border flex cursor-pointer items-center text-[#00000080] transition-transform duration-150 active:scale-95"
					>
						<TaskStatusLabel value={status} />
						<Icon data={ChevronDown} fill="#00000080" size={16} />
					</div>
				</div>
			)}
			renderSelectedOption={(opt) => {
				return (
					<div
						style={{
							paddingInlineEnd: '0px',
						}}
						className={`w-full! px-1! pe-0! scroll-pe-0! g-label g-label_size_s g-label_theme_${taskThemeMapper[opt.value as TaskStatus]} flex items-center gap-1.5 `}
					>
						{taskStatusIconMapper('s')[opt.value as TaskStatus]}
						{opt.content}
					</div>
				);
			}}
			disabled={
				!user.isAdmin &&
				user.role !== 'Director' &&
				(userRole === TaskMemberRole.Observer ||
					(status === TaskStatus.Completed &&
						userRole !== TaskMemberRole.Creator))
			}
			onUpdate={async (e) => {
				await updateTaskStatus(e[0] as TaskStatus);
			}}
			options={getTaskStatusOptions(
				userRole,
				user.isAdmin || user.role === 'Director',
			)}
		/>
	);
}

export function getTaskStatusOptions(
	role: TaskMemberRole | undefined,
	isAdmin: boolean,
): { value: TaskStatus; content: string; disabled?: boolean }[] {
	return [
		{
			value: TaskStatus.Open,
			content: 'Открыта',
			disabled: !isAdmin && role === TaskMemberRole.Observer,
		},
		{
			value: TaskStatus.InProgress,
			content: 'В процессе',
			disabled: !isAdmin && role === TaskMemberRole.Observer,
		},
		{
			value: TaskStatus.Done,
			content: 'Ожидает контроля',
			disabled: !isAdmin && role === TaskMemberRole.Observer,
		},
		{
			value: TaskStatus.Completed,
			content: 'Завершено',
			disabled: !isAdmin && role !== TaskMemberRole.Creator,
		},
	];
}
