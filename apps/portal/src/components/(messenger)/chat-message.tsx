import type { ReactNode } from 'react';

import { Avatar, Card, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function ChatMessage({
	avatar,
	title,
	time,
	children,
	isMe,
}: {
	avatar?: string;
	title: string;
	time: string;
	children: ReactNode;
	isMe?: boolean;
}) {
	return (
		<div className={cn('flex w-full', { 'justify-end': isMe })}>
			<div className="flex max-w-[80%] items-start gap-[12px]">
				{!isMe && (
					<Avatar
						imgUrl={avatar}
						text={title}
						size="m"
						className="size-[36px]! flex-none"
						backgroundColor="#844DBB"
						color="#fff"
					/>
				)}
				<Card
					className={cn(
						'relative flex w-full min-w-[250px] flex-col px-4 py-2',
						{ 'bg-[#4A71D6]!': isMe, 'bg-white!': !isMe },
					)}
				>
					<div className="flex items-center justify-between gap-[32px]">
						<Text
							variant="subheader-1"
							className={cn('mb-1 font-semibold!', { 'text-white!': isMe })}
						>
							{title}
						</Text>
						<Text
							variant="body-short"
							color="secondary"
							className={cn({ 'text-white/70!': isMe })}
						>
							{time}
						</Text>
					</div>
					<Text className={cn({ 'text-white!': isMe })}>{children}</Text>
				</Card>
				{isMe && (
					<Avatar
						imgUrl={avatar}
						text={title}
						size="m"
						className="size-[36px]! flex-none"
						backgroundColor="#844DBB"
						color="#fff"
					/>
				)}
			</div>
		</div>
	);
}
