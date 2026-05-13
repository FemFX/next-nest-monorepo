import type { ReactNode } from 'react';

import { ChevronsDown, ChevronsUp, Equal } from '@gravity-ui/icons';
import { Icon, Label, type LabelProps, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import type { Priority } from '@manage-easy/sdk/types';

const themeMapper: Record<Priority, LabelProps['theme']> = {
	High: 'danger',
	Normal: 'normal',
	Low: 'success',
};
export const labelMapper: Record<Priority, string> = {
	High: 'Высокий',
	Normal: 'Нормальный',
	Low: 'Низкий',
};

const IconMapper: Record<Priority, ReactNode> = {
	High: <Icon data={ChevronsUp} size={14} />,
	Normal: <Icon data={Equal} size={14} />,
	Low: <Icon data={ChevronsDown} size={14} />,
};

export function PriorityLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'value' | 'theme' | 'children'> & {
	value: Priority;
}) {
	return (
		<Label
			className={cn('rounded-[16px]!', className)}
			icon={IconMapper[value]}
			size="s"
			theme={themeMapper[value]}
			{...props}
		>
			{labelMapper[value]}
		</Label>
	);
}

const ShortIconMapper: Record<Priority, ReactNode> = {
	High: <Icon data={ChevronsUp} size={12} />,
	Normal: <Icon data={Equal} size={12} />,
	Low: <Icon data={ChevronsDown} size={12} />,
};

export function ShortPriorityLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'value' | 'theme' | 'children'> & {
	value: Priority;
}) {
	if (value === 'Normal') {
		return null;
	}
	return (
		<Tooltip content={`${labelMapper[value]} приоритет`} openDelay={300}>
			<Label
				className={className}
				icon={ShortIconMapper[value]}
				size="xs"
				theme={themeMapper[value]}
				{...props}
			/>
		</Tooltip>
	);
}
