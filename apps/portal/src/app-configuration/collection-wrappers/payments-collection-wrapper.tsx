import type { PropsWithChildren } from 'react';

import { Detail } from '@gravity-ui/illustrations';
import { cn } from '@manage-easy/cn';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function PaymentsCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	description = 'Тут будет финансовая статистика по проекту',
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
			cover={<Detail height={illustrationHeight} width={illustrationWidth} />}
			description={description}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={cn('size-full!', className)}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
