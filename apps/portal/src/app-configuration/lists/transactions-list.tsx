import { type FieldValues } from '@manage-easy/hook-forms';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { useGetTransactions } from '@manage-easy/sdk/hooks/transactions';
import { TransactionType } from '@manage-easy/sdk/types';
import { ListProps, SelectableList } from './base';

const CreateTransactionModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-transaction').then(
			(e) => e.CreateTransactionModal,
		),
	{ ssr: false },
);

export function TransactionsList<T extends FieldValues = FieldValues>({
	type,
	...props
}: ListProps<T> & { type?: TransactionType }) {
	const { data, isLoading } = useGetTransactions({ type });
	const filteredTransactions = (data ?? []).filter((transaction) => {
		const totalCashFlowAmount = transaction.cashFlows.reduce(
			(sum, cashFlow) => sum + cashFlow.amount,
			0,
		);
		return transaction.amount > totalCashFlowAmount;
	});

	return (
		<SelectableList
			{...props}
			data={filteredTransactions}
			isLoading={isLoading}
			getItemKey={(transaction) => transaction.id}
			getItemLabel={(transaction) => transaction.title}
			getItemKeywords={(transaction) => [transaction.title]}
			onActionClick={() =>
				NiceModal.show(CreateTransactionModal, {
					type: TransactionType.Income ? 'income' : 'outcome',
				})
			}
		/>
	);
}
