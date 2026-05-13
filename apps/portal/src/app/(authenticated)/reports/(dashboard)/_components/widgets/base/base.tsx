import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { PropsWithChildren } from 'react';

export function BaseWidget({
	title,
	children,
	className,
}: PropsWithChildren<{
	title: string;
	className?: string;
}>) {
	return (
		<div
			className={cn(
				'rounded-[16px] h-[240px] shadow-[0_0_0_0_rgba(64,72,98,0)] px-6 py-5 bg-white flex flex-col',
				className,
			)}
		>
			<Text variant="header-1" className="mb-[12px]">
				{title}
			</Text>
			{children}
		</div>
	);
}
