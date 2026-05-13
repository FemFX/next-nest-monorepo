import { Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ProjectStatus } from '@manage-easy/sdk/types';

import { projectStatusMapper } from '@/app-configuration/mappers/project-status';

const themeMapper: Record<ProjectStatus, LabelProps['theme']> = {
	[ProjectStatus.Draft]: 'utility',
	[ProjectStatus.InProgress]: 'info',
	[ProjectStatus.OnHold]: 'danger',
	[ProjectStatus.Cancelled]: 'normal',
	[ProjectStatus.Done]: 'success',
	[ProjectStatus.Completed]: 'success',
};

export function ProjectStatusLabel({
	value,
	className,
	children,
	...props
}: Omit<LabelProps, 'theme' | 'value'> & {
	value: ProjectStatus;
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			size="s"
			theme={themeMapper[value]}
			{...props}
		>
			{projectStatusMapper[value]}
			{children}
		</Label>
	);
}
