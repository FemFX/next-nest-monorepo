import type { ReactNode } from 'react';

import { CircleCheck, CirclePlay, Clock, Eye } from '@gravity-ui/icons';
import { LabelProps, Tooltip } from '@gravity-ui/uikit';
import { Icon, Label } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { TaskStatus } from '@manage-easy/sdk/types';

import { taskStatusMapper } from '@/app-configuration/mappers/task-status';

export const taskThemeMapper: Record<TaskStatus, LabelProps['theme']> = {
	[TaskStatus.Open]: 'warning',
	[TaskStatus.InProgress]: 'info',
	[TaskStatus.Done]: 'utility',
	[TaskStatus.Completed]: 'success',
};
export const taskStatusIconMapper: (
	size: 'xs' | 's' | 'm',
) => Record<TaskStatus, ReactNode> = (size) => ({
	[TaskStatus.Open]: (
		<Icon
			data={CirclePlay}
			size={size === 'xs' ? 14 : size === 's' ? 16 : 18}
		/>
	),
	[TaskStatus.InProgress]: (
		<Icon data={Clock} size={size === 'xs' ? 14 : size === 's' ? 16 : 18} />
	),
	[TaskStatus.Done]: (
		<Icon data={Eye} size={size === 'xs' ? 14 : size === 's' ? 16 : 18} />
	),
	[TaskStatus.Completed]: (
		<Icon
			data={CircleCheck}
			size={size === 'xs' ? 14 : size === 's' ? 16 : 18}
		/>
	),
});

export function TaskStatusLabel({
	value,
	className,
	size = 's',
	...props
}: Omit<LabelProps, 'children' | 'theme' | 'value' | 'icon'> & {
	value: TaskStatus;
	size?: 'xs' | 's' | 'm';
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			icon={taskStatusIconMapper(size)[value]}
			size="s"
			theme={taskThemeMapper[value]}
			{...props}
		>
			{taskStatusMapper[value]}
		</Label>
	);
}

export function TaskStatusLabelShort({
	value,
	className,
	size = 's',
	...props
}: Omit<LabelProps, 'children' | 'theme' | 'value' | 'icon'> & {
	value: TaskStatus;
	size?: 'xs' | 's' | 'm';
}) {
	return (
		<Tooltip content={taskStatusMapper[value]}>
			<Label
				className={cn('rounded-[16px]!', className)}
				icon={taskStatusIconMapper(size)[value]}
				size="s"
				theme={taskThemeMapper[value]}
				{...props}
			/>
		</Tooltip>
	);
}
