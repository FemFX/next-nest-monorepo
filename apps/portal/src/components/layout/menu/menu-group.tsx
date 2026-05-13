'use client';

import type { ReactNode } from 'react';

import { ArrowToggle, Disclosure, Text } from '@gravity-ui/uikit';

export function MenuGroup({
	children,
	label,
	defaultExpanded,
}: {
	label: string;
	children: ReactNode;
	defaultExpanded?: boolean;
}) {
	return (
		<Disclosure defaultExpanded={defaultExpanded ?? false}>
			<Disclosure.Summary>
				{(props) => (
					<div
						className="flex cursor-pointer items-center justify-between gap-[8px] px-[16px] py-[14px] transition-colors hover:bg-black/10"
						{...props}
					>
						<Text variant="body-1" className="font-medium text-black!">
							{label}
						</Text>
						<ArrowToggle
							size={14}
							direction={props.expanded ? 'top' : 'bottom'}
						/>
					</div>
				)}
			</Disclosure.Summary>
			<div className="flex flex-col w-full">{children}</div>
		</Disclosure>
	);
}
