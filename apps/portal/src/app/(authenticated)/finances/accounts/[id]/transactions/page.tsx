import { financialAccountsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { TransactionsDataTable } from '@/app-configuration/data-tables/transactions';
import { BankAccountLayout } from '../_components/_layout';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return financialAccountsService
		.getFinancialAccount(Number(id))
		.then(({ data: bankAccount }) => ({
			title: `${bankAccount.title} | Финансовый счет`,
		}))
		.catch(() => ({}));
}

export default async function BankAccountTransactionsPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const bankAccountId = Number(id);

	return (
		<BankAccountLayout accountId={bankAccountId}>
			<TransactionsDataTable financialAccountId={bankAccountId} />
		</BankAccountLayout>
	);
}
