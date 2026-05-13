import { Text } from '@gravity-ui/uikit';
import { PropsWithChildren } from 'react';

export function Section({
	title,
	children,
}: PropsWithChildren<{ title: string }>) {
	return (
		<>
			<div className="flex w-full items-center justify-between px-[20px]">
				<Text variant="subheader-2">{title}</Text>
			</div>
			{children}
		</>
	);
}
