'use client';

import { EllipsisVertical, Magnifier } from '@gravity-ui/icons';
import { Avatar, Button, Icon, Text } from '@gravity-ui/uikit';

export function ChatHeader({
	avatar,
	title,
	description,
}: {
	avatar?: string;
	title: string;
	description?: string;
}) {
	return (
		<div className="flex h-[72px] w-full justify-between gap-[16px] border-b border-black/10 bg-white px-[16px]">
			<div className="flex h-[72px] items-center gap-[12px]">
				<Avatar
					imgUrl={avatar}
					text={title}
					size="l"
					className="size-[36px]!"
					backgroundColor="#844DBB"
					color="#fff"
				/>
				<div className="flex flex-col">
					<Text variant="subheader-3" className="font-semibold!">
						{title}
					</Text>
					{description && (
						<Text variant="body-1" color="secondary">
							{description}
						</Text>
					)}
				</div>
			</div>
			<div className="flex h-[72px] items-center gap-[8px]">
				<Button view="flat-action" size="xl">
					<Icon data={Magnifier} size={20} />
				</Button>
				<Button view="flat-action" size="xl">
					<Icon data={EllipsisVertical} size={20} />
				</Button>
			</div>
		</div>
	);
}
