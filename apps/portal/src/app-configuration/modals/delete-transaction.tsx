import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useUpdateCashFlows } from '@manage-easy/sdk/hooks/cashFlows';
import {
	getTransactionsQueryKey,
	useDeleteTransaction,
	useGetTransaction,
} from '@manage-easy/sdk/hooks/transactions';
import { useQueryClient } from '@tanstack/react-query';

export const DeleteTransactionDialog = NiceModal.create<{
	transactionId: number;
	projectId?: number;
	architecturalProjectId?: number;
	onSuccess?: () => void;
}>(({ transactionId, onSuccess, architecturalProjectId, projectId }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

	const { data: cashFlowIds } = useGetTransaction(transactionId, {
		query: {
			select: (data) => data.cashFlows.map((cf) => cf.id),
			enabled: !!architecturalProjectId || !!projectId,
		},
	});

	const { mutateAsync: updateTransaction, isPending: isUpdatePending } =
		useUpdateCashFlows({
			mutation: {
				onSuccess: async () => {
					onSuccess?.();
					await queryClient.invalidateQueries({
						queryKey: getTransactionsQueryKey(),
					});
					await modal.hide();
				},
			},
		});
	const { mutateAsync: deleteTransaction, isPending: isDeletePending } =
		useDeleteTransaction({
			mutation: {
				onSuccess: async () => {
					onSuccess?.();
					await modal.hide();
				},
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить транзакцию?"
			// onSuccess={() => deleteTransaction({ id: transactionId })}
			onSuccess={() => {
				if (projectId) {
					return updateTransaction({
						data: {
							ids: cashFlowIds || [],
							data: { projectId: null },
						},
					});
				}
				if (architecturalProjectId) {
					return updateTransaction({
						data: {
							ids: cashFlowIds || [],
							data: { architecturalProjectId: null },
						},
					});
				}
				return deleteTransaction({ id: transactionId });
			}}
			isLoading={isDeletePending || isUpdatePending}
		/>
	);
});
