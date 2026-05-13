import type { PropsWithChildren } from 'react';

import { Bucket } from '@gravity-ui/illustrations';

import { CreateTransactionCategoryButton } from '@/app-configuration/create-buttons/create-transaction-category-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function TransactionCategoriesCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	description = 'Добавьте статью, чтобы начать работу',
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
			action={<CreateTransactionCategoryButton />}
			cover={<Bucket height={illustrationHeight} width={illustrationWidth} />}
			description={description}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
