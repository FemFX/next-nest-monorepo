import type { ReactNode } from 'react';

import { cn } from '@manage-easy/cn';

export function ChatContainer({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				'flex size-full flex-col overflow-hidden bg-[url(/images/backgrounds/chat.webp)] bg-cover bg-no-repeat',
				className,
			)}
		>
			{children}
		</div>
	);
}
