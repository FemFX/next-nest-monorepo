import type React from 'react';
import type { ReactNode } from 'react';

import { PlaceholderContainer } from '@gravity-ui/uikit';
import { Card } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/ui';

export function EmptyScreen({
	imageSrc,
	className,
	title,
	description,
	action,
	borderNone,
	children,
}: {
	className?: string;
	imageSrc?: string;
	title: string;
	description?: string;
	action?: ReactNode;
	borderNone?: boolean;
	children?: NonNullable<React.ReactNode>;
}) {
	return (
		<Card
			className={cn(
				'flex size-full! flex-col items-center justify-center gap-4 bg-white!',
				className,
			)}
			view={borderNone ? 'clear' : undefined}
		>
			<PlaceholderContainer
				image={
					imageSrc
						? { src: imageSrc }
						: (children as NonNullable<React.ReactNode>)
				}
				title={title}
				description={description}
				size="l"
				align="center"
				actions={
					<div className="g-placeholder-container__actions flex items-center gap-[20px]">
						{action}
					</div>
				}
				direction="column"
				className="[&>div]:w-full w-full"
			/>
		</Card>
	);
}

export function WithEmptyScreen({
	imageSrc,
	className,
	title,
	description,
	action,
	isEmpty,
	children,
	borderNone,
	cover,
}: {
	className?: string;
	imageSrc?: string;
	title: string;
	description?: string;
	action?: ReactNode;
	isEmpty: boolean;
	children: ReactNode;
	borderNone?: boolean;
	cover?: NonNullable<React.ReactNode>;
}) {
	return (
		<Show
			when={!isEmpty}
			fallback={
				<EmptyScreen
					action={action}
					borderNone={borderNone}
					className={className}
					description={description}
					imageSrc={imageSrc}
					title={title}
				>
					{cover}
				</EmptyScreen>
			}
		>
			{children}
		</Show>
	);
}
