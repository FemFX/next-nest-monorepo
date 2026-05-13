'use client';

import { CreateImprestFundButton } from '@/app-configuration/create-buttons/create-imprest-fund';
import { CreateTransactionButton } from '@/app-configuration/create-buttons/create-transaction-button';
import { useFinancesTab } from '@/app/(authenticated)/finances/operations/_tabs';
import { Divider } from '@gravity-ui/uikit';

export function OperationsActions() {
	const tab = useFinancesTab();

	if (tab === 'imprest-fund') {
		return (
			<>
				<CreateImprestFundButton type="outcome" />
				<Divider orientation="vertical" className="h-[36px]!" />
				<CreateImprestFundButton type="betray" />
				<CreateImprestFundButton type="return" />
			</>
		);
	}

	return (
		<>
			<CreateTransactionButton type="income" />
			<CreateTransactionButton type="outcome" />
			<Divider orientation="vertical" className="h-[36px]!" />
			<CreateTransactionButton type="transfer" />
		</>
	);
}
