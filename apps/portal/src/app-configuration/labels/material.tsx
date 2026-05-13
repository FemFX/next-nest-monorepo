import type { ReactNode } from 'react';

import { Label, type LabelProps } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	BrickWallIcon,
	CuboidIcon,
	LayoutDashboardIcon,
	TreeDeciduousIcon,
} from 'lucide-react';

import { Material, materialMapper } from '@/app-configuration/mappers/material';

const IconMapper: Record<Material, ReactNode> = {
	[Material.AeratedConcrete]: <CuboidIcon size={14} />,
	[Material.Ceramic]: <LayoutDashboardIcon size={14} />,
	[Material.Brick]: <BrickWallIcon size={14} />,
	[Material.Frame]: <TreeDeciduousIcon size={14} />,
	[Material.Monolithic]: <CuboidIcon size={14} />,
};

const themeMapper: Record<Material, LabelProps['theme']> = {
	[Material.AeratedConcrete]: 'normal',
	[Material.Ceramic]: 'warning',
	[Material.Brick]: 'danger',
	[Material.Frame]: 'success',
	[Material.Monolithic]: 'normal',
};

export function MaterialLabel({
	value,
	className,
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children'> & {
	value: Material;
}) {
	return (
		<Label
			size="s"
			className={cn('rounded-[16px]!', className)}
			icon={IconMapper[value]}
			theme={themeMapper[value]}
			{...props}
		>
			{materialMapper[value]}
		</Label>
	);
}
