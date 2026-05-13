'use client';

import { TransactionsDataTable } from '@/app-configuration/data-tables/transactions';
import { FinancialAccountType } from '@manage-easy/sdk/types';
import { useFinancesTab } from './_tabs';

export function OperationsTable() {
	const tab = useFinancesTab();

	return (
		<TransactionsDataTable
			financialAccountType={
				tab === 'imprest-fund' ? FinancialAccountType.Individual : undefined
			}
		/>
	);
}
