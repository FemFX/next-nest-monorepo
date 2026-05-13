import { Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ArchitecturalProjectStatus } from '@manage-easy/sdk/types';

import { architecturalProjectStatusMapper } from '@/app-configuration/mappers/architectural-project-status';

const themeMapper: Record<ArchitecturalProjectStatus, LabelProps['theme']> = {
	[ArchitecturalProjectStatus.Draft]: 'utility',
	[ArchitecturalProjectStatus.InProgress]: 'info',
	[ArchitecturalProjectStatus.OnHold]: 'danger',
	[ArchitecturalProjectStatus.Cancelled]: 'normal',
	[ArchitecturalProjectStatus.Done]: 'success',
	[ArchitecturalProjectStatus.Completed]: 'success',
};

export function ArchitecturalProjectStatusLabel({
	value,
	className,
	children,
	...props
}: Omit<LabelProps, 'theme' | 'value'> & {
	value: ArchitecturalProjectStatus;
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			size="s"
			theme={themeMapper[value]}
			{...props}
		>
			{architecturalProjectStatusMapper[value]}
			{children}
		</Label>
	);
}
