import { ListProps, SelectableList } from '@/app-configuration/lists/base';
import { type FieldValues } from '@manage-easy/hook-forms';

import { useGetTransactions } from '@manage-easy/sdk/hooks/transactions';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { TransactionType } from '@manage-easy/sdk/types';
import { useHotkeys } from '@mantine/hooks';

const CreateTransactionModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-transaction').then(
			(e) => e.CreateTransactionModal,
		),
	{ ssr: false },
);

export function TransactionsList<T extends FieldValues = FieldValues>(
	props: ListProps<T>,
) {
	const { data, isLoading } = useGetTransactions({});

	const filteredTransactions = (data ?? []).filter((transaction) => {
		const totalCashFlowAmount = transaction.cashFlows.reduce(
			(sum, cashFlow) => sum + cashFlow.amount,
			0,
		);
		return transaction.amount > totalCashFlowAmount;
	});
	useHotkeys([
		[
			'ctrl+K',
			() =>
				NiceModal.show(CreateTransactionModal, {
					type: TransactionType.Income ? 'income' : 'outcome',
				}),
		],
		[
			'mod+K',
			() =>
				NiceModal.show(CreateTransactionModal, {
					type: TransactionType.Income ? 'income' : 'outcome',
				}),
		],
	]);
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
