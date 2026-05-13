import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { PropsWithChildren, ReactNode } from 'react';

export function SimpleNumberWidget({
	title,
	value,
	subtitle,
	children,
	className,
	contrast,
}: PropsWithChildren<{
	title: string;
	value?: ReactNode;
	subtitle: string;
	className?: string;
	contrast?: boolean;
}>) {
	return (
		<div
			className={cn(
				'rounded-[16px] h-[240px] shadow-[0_0_0_0_rgba(64,72,98,0)] px-6 py-5 bg-white flex flex-col',
				className,
			)}
		>
			<Text color="primary">{title}</Text>
			{value && (
				<Text variant="display-3" color="complementary" className="mt-[5px]">
					{value}
				</Text>
			)}
			{children}
			<Text color={contrast ? 'secondary' : 'hint'} className="mt-auto">
				{subtitle}
			</Text>
		</div>
	);
}
