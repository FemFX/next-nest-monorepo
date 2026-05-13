import type { ReactNode } from 'react';

import { Text } from '@gravity-ui/uikit';

export function ChatMessageSeparator({
	children,
}: {
	children: ReactNode;
}) {
	return (
		<div className="flex items-center justify-center py-[16px]">
			<div className="rounded-[36px] bg-white/50 px-[12px] py-[8px] font-semibold!">
				<Text variant="body-1" color="secondary">
					{children}
				</Text>
			</div>
		</div>
	);
}
