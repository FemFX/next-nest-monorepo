'use client';

import { BellSlash, Pin, PinFill } from '@gravity-ui/icons';
import { Avatar, Icon, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function ChatListItem({
	avatar,
	lastMessageAt,
	lastMessageText,
	title,
	description,
	pinned,
	muted,
	hasBorder,
	onClick,
	isActive,
}: {
	avatar?: string;
	lastMessageAt?: string | null;
	lastMessageText?: string | null;
	title: string;
	description: string;
	pinned?: boolean;
	muted?: boolean;
	hasBorder?: boolean;
	onClick?: () => void;
	isActive?: boolean;
}) {
	return (
		<div
			onClick={onClick}
			onKeyDown={onClick}
			className={cn(
				'flex min-w-[300px] cursor-pointer flex-col gap-[8px] bg-[var(--g-color-private-white-1000-solid)] px-4 py-3 transition hover:bg-[var(--g-color-private-black-50-solid)]',
				{
					'border-b border-black/10': hasBorder,
					'bg-[#c9d8ff]!': isActive,
				},
			)}
		>
			<div className="flex items-start justify-between gap-[8px]">
				<div className="flex items-center gap-[8px]">
					<Avatar
						imgUrl={avatar}
						text={title}
						size="l"
						className="size-[36px]! flex-none"
						backgroundColor="#844DBB"
						color="#fff"
					/>
					<div className="flex flex-col gap-[2px]">
						{muted ? (
							<div className="flex items-center gap-[8px]">
								<Text variant="subheader-2" className="font-semibold!">
									{title}
								</Text>
								<Icon data={BellSlash} className="text-black/50!" />
							</div>
						) : (
							<Text variant="subheader-2" className="font-semibold!">
								{title}
							</Text>
						)}

						<Text variant="body-1" color="secondary">
							{description}
						</Text>
					</div>
				</div>
				{lastMessageAt && (
					<Text variant="body-short" color="secondary">
						{lastMessageAt}
					</Text>
				)}
			</div>
			<div className="flex items-end justify-between">
				{lastMessageText && <Text variant="body-1">{lastMessageText}</Text>}
				<Icon
					data={pinned ? PinFill : Pin}
					size={20}
					className="text-black/50!"
				/>
			</div>
		</div>
	);
}
