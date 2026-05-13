'use client';

import type { PropsWithChildren } from 'react';

import { usePathname } from 'next/navigation';

import { CreateImprestFundButton } from '@/app-configuration/create-buttons/create-imprest-fund';
import { CreateTransactionButton } from '@/app-configuration/create-buttons/create-transaction-button';
import { Layout } from '@/components/layout';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { routes } from '@/lib/routes';
import { Divider } from '@gravity-ui/uikit';
import { useGetFinancialAccount } from '@manage-easy/sdk/hooks/financialAccounts';

export function BankAccountLayout({
	children,
	accountId,
	navBar,
	selectedTab,
}: PropsWithChildren<{
	accountId: number;
	navBar?: NavBarProps;
	selectedTab?: BankAccountTab;
}>) {
	const selectedId = usePathname();

	const { data } = useGetFinancialAccount(accountId, {
		query: {
			select: (data) => ({
				title: data.title,
				type: data.type,
			}),
		},
	});

	const basePath = routes.financeAccount(accountId);

	const availableTabs = Object.keys(tabMapper).map((tab) => ({
		pathname: `${basePath}/${tab}`,
		title: tabMapper[tab as Exclude<BankAccountTab, ''>],
	}));

	return (
		<Layout
			navBar={{
				...navBar,
				title: data?.title ?? 'Загрузка...',
				top: {
					...navBar?.top,
					right: data ? (
						<>
							{data.type === 'Individual' ? (
								<>
									<CreateImprestFundButton
										fromAccountId={accountId}
										type="outcome"
									/>
									<Divider orientation="vertical" className="h-[36px]!" />
									<CreateImprestFundButton
										toAccountId={accountId}
										type="betray"
									/>
									<CreateImprestFundButton
										fromAccountId={accountId}
										type="return"
									/>
								</>
							) : (
								<>
									<CreateTransactionButton
										toAccountId={accountId}
										type="income"
									/>
									<CreateTransactionButton
										fromAccountId={accountId}
										type="outcome"
									/>
									<Divider orientation="vertical" className="h-[36px]!" />
									<CreateTransactionButton
										fromAccountId={accountId}
										type="transfer"
									/>
								</>
							)}
						</>
					) : undefined,
				},
				tabs: {
					active: selectedTab ? `${basePath}/${selectedTab}` : selectedId,
					items: [{ pathname: basePath, title: 'Обзор' }, ...availableTabs],
				},
			}}
		>
			{children}
		</Layout>
	);
}

type BankAccountTab = '' | 'transactions';

const tabMapper: Record<Exclude<BankAccountTab, ''>, string> = {
	transactions: 'Денежные операции',
};
