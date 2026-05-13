'use client';

import type { ReactNode } from 'react';

import { SegmentedRadioGroup, useMobile } from '@gravity-ui/uikit';
import { Select } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';

import { type ViewSwitcherItemKey, viewSwitcherItem } from './config';

const searchKey = 'view';

export function ViewSwitcher({
	views: viewsKeys,
}: {
	views: ViewSwitcherItemKey[];
}) {
	const views = viewsKeys.map((e) => viewSwitcherItem[e]);
	const isMobile = useMobile();

	const availableViews = views.map((e) => e.id as string);

	const [value, onUpdate] = useQueryState<string>(
		searchKey,
		parseAsStringEnum(availableViews)
			.withDefault(availableViews[0] ?? '')
			.withOptions({
				shallow: false,
			}),
	);

	if (isMobile) {
		return (
			<Select
				className="shrink-0!"
				size="l"
				value={[views.find((v) => v.id === value)?.caption || views[0].caption]}
				multiple={false}
				onUpdate={(e) => onUpdate(e[0])}
			>
				{views.map(({ id, icon, caption }) => (
					<Select.Option value={id} key={id}>
						<div className="flex items-center gap-[6px]">
							{icon}
							{caption}
						</div>
					</Select.Option>
				))}
			</Select>
		);
	}

	return (
		<SegmentedRadioGroup
			size="l"
			value={value || undefined}
			options={views.map(({ id, icon, caption }) => ({
				value: id,
				content: (
					<span className="flex items-center gap-[6px]">
						{icon}
						{caption}
					</span>
				),
			}))}
			onUpdate={onUpdate}
		/>
	);
}

export function ViewSwitcherPanel({
	id,
	className,
	views,
	children,
}: {
	id: string;
	className?: string;
	views: string[];
	children: ReactNode;
}) {
	const [view] = useQueryState(
		searchKey,
		parseAsStringEnum(views)
			.withDefault(views[0] ?? '')
			.withOptions({
				shallow: false,
			}),
	);

	if (view !== id) {
		return null;
	}

	return <div className={cn('h-full', className)}>{children}</div>;
}
