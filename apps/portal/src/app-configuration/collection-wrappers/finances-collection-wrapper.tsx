import type { PropsWithChildren } from 'react';

import { Detail } from '@gravity-ui/illustrations';
import type { TaskableEntity } from '@manage-easy/sdk/types';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function FinancesCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	description = 'Не хватает данных для отрисовки графика',
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string | null;
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
}>) {
	return (
		<WithEmptyScreen
			cover={<Detail height={illustrationHeight} width={illustrationWidth} />}
			description={description ?? undefined}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
