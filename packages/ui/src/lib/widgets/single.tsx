'use client';

import type { ReactNode } from 'react';

import { ArrowUpRightFromSquare } from '@gravity-ui/icons';
import { Button, Card, Icon, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function SingleWidget({
	counter,
	title,
	children,
	href,
	actions,
	className,
}: {
	title: string;
	counter?: number;
	children: ReactNode;
	href?: string;
	actions?: ReactNode;
	className?: string;
}) {
	return (
		<Card
			view="raised"
			className={cn('flex h-full flex-col overflow-hidden', className)}
		>
			<div className="flex h-[45px] w-full items-center justify-between gap-[8px] border-b border-black/10 bg-white px-[20px] py-[9px]">
				<div className="flex items-center gap-[8px]">
					<Text className="font-medium!" variant="body-3">
						{title}
					</Text>
					{typeof counter !== 'undefined' && (
						<Text className="font-medium! text-[#4A71D6]!" variant="body-2">
							{counter}
						</Text>
					)}
				</div>

				<div className="flex items-center gap-[8px]">
					{href ? (
						<Button size="l" view="flat-secondary">
							<Icon data={ArrowUpRightFromSquare} size={24} />
						</Button>
					) : null}
					{actions}
				</div>
			</div>
			{children}
		</Card>
	);
}
