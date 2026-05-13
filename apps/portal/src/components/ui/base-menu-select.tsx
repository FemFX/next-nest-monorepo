'use client';

import { Select, SelectProps } from '@gravity-ui/uikit';
import { usePathname, useRouter } from 'next/navigation';
import { FC, ReactNode } from 'react';

export type MenuItem = {
	value: string;
	label: ReactNode;
	href: string;
};

type Props = SelectProps & {
	items: MenuItem[];
	defaultPlaceholder?: string;
	mobileOnly?: boolean;
};

export const BaseMenuSelect: FC<Props> = ({
	items,
	mobileOnly = true,
	defaultPlaceholder = 'Выберите раздел',
	...selectProps
}) => {
	const router = useRouter();
	const pathname = usePathname();

	const currentValue = items.find((item) => pathname === item.href)?.value;

	return (
		<div className={mobileOnly ? 'sm:hidden' : ''}>
			<Select
				multiple={false}
				{...selectProps}
				options={items.map((item) => ({
					value: item.value,
					content: item.label,
				}))}
				value={currentValue ? [currentValue] : undefined}
				onUpdate={(selected) => {
					const target = items.find((item) => item.value === selected[0]);
					if (target) router.push(target.href);
				}}
				placeholder={defaultPlaceholder}
			/>
		</div>
	);
};
