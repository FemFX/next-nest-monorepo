import type { PropsWithChildren } from 'react';

import { Chart } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function ChartCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	description = '',
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
}>) {
	return (
		<WithEmptyScreen
			action={null}
			cover={<Chart height={illustrationHeight} width={illustrationWidth} />}
			description={description}
			title="Недостаточно данных для отрисовки графика"
			isEmpty={isEmpty}
			className={cn('size-full', className)}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
