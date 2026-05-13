import type { ReactNode } from 'react';

import { Cube, Sack, Wrench } from '@gravity-ui/icons';
import { Icon, Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ResourceType } from '@manage-easy/sdk/types';

import { resourceTypeMapper } from '@/app-configuration/mappers/resource-type';

export const IconMapper: (
	size: 'xs' | 's' | 'm',
) => Record<ResourceType, ReactNode> = (size) => ({
	// [ResourceType.People]: (
	//   <Icon
	//     data={PersonWorker}
	//     size={size === 'xs' ? 14 : size === 's' ? 16 : 18}
	//   />
	// ),
	[ResourceType.Mechanisms]: (
		<Icon data={Wrench} size={size === 'xs' ? 14 : size === 's' ? 16 : 18} />
	),
	[ResourceType.Overhead]: (
		<Icon data={Sack} size={size === 'xs' ? 14 : size === 's' ? 16 : 18} />
	),
	[ResourceType.Material]: (
		<Icon data={Cube} size={size === 'xs' ? 14 : size === 's' ? 16 : 18} />
	),
});

const themeMapper: Record<ResourceType, LabelProps['theme']> = {
	[ResourceType.Material]: 'danger',
	// [ResourceType.People]: 'info',
	[ResourceType.Mechanisms]: 'utility',
	[ResourceType.Overhead]: 'normal',
};

export function ResourceTypeLabel({
	value,
	className,
	size = 's',
	short,
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children' | 'size'> & {
	value: ResourceType;
	size?: 'xs' | 's' | 'm';
	short?: boolean;
}) {
	return (
		<Label
			icon={IconMapper(size)[value]}
			theme={themeMapper[value]}
			className={cn('rounded-[16px]!', className)}
			title={resourceTypeMapper[value]}
			{...props}
		>
			{short
				? resourceTypeMapper[value].slice(0, 3)
				: resourceTypeMapper[value]}
		</Label>
	);
}
