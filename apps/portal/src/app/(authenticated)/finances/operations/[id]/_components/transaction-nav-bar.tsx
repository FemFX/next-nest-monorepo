'use client';

import type { NavBarProps } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useGetTransaction } from '@manage-easy/sdk/hooks/transactions';
import { TransactionTab, getTransactionTabsInfo } from './tabs';

export function TransactionNavBar({
	top,
	pathname,
	selectedTab,
	transactionId,
}: {
	top?: NavBarProps['top'];
	pathname: string;
	selectedTab?: TransactionTab;
	transactionId: number;
}) {
	const { data: title } = useGetTransaction(transactionId, {
		query: {
			select: (data) => data.title,
		},
	});
	const { basePath, tabs } = getTransactionTabsInfo(transactionId);

	return (
		<HeaderNavBar
			title={title ?? 'Загрузка..'}
			top={top}
			tabs={{
				active: selectedTab ? `${basePath}/${selectedTab}` : (pathname ?? ''),
				items: [
					{
						pathname: basePath,
						title: 'Обзор',
					},
					...tabs,
				],
			}}
		/>
	);
}
