import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { TransactionEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateTransactionForm } from '../forms/update-transaction-form';

export const UpdateTransactionModal = NiceModal.create<{
	onSuccess?: (data?: TransactionEntity) => void;
	transactionId: number;
}>(({ onSuccess, transactionId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Обновить транзакцию">
			<UpdateTransactionForm
				id={transactionId}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
