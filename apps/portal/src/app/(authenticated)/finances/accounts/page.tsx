import type { Metadata } from 'next';

import { CreateFinanceAccountButton } from '@/app-configuration/create-buttons/create-finance-account-button';
import { AccountsTable } from '@/app/(authenticated)/finances/accounts/_table';
import { OperationsTabs } from '@/app/(authenticated)/finances/operations/_tabs';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Счета компании',
};

export default function BankAccountsPage() {
	return (
		<Layout
			navBar={{
				title: 'Счета компании',
				top: {
					right: <CreateFinanceAccountButton />,
					search: true,
				},
				tabsSlot: <OperationsTabs />,
			}}
		>
			<AccountsTable />
		</Layout>
	);
}
