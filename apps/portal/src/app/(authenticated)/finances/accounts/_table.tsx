'use client';

import { BankFinanceDataTable } from '@/app-configuration/data-tables/bank-accounts';
import { FinancialAccountType } from '@manage-easy/sdk/types';
import { useFinancesTab } from '../operations/_tabs';

export function AccountsTable() {
	const tab = useFinancesTab();

	return (
		<BankFinanceDataTable
			type={
				tab === 'imprest-fund' ? FinancialAccountType.Individual : undefined
			}
			view={tab === 'imprest-fund' ? 'imprest-fund' : undefined}
		/>
	);
}
