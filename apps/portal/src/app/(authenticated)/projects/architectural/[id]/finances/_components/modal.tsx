import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateCashFlowForm } from '@/app-configuration/forms/create-cash-flow-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { useForm } from '@manage-easy/hook-forms';
import { TransactionsList } from './list';

export const CreateTransactionModal = NiceModal.create<{
	architecturalProjectId: number;
}>(({ architecturalProjectId }) => {
	const form = useForm<{ transactionId: number }>({ mode: 'onChange' });
	const modal = useModal();
	const transactionId = form.watch('transactionId');
	return (
		<BaseDialogWrapper size="m" title="Новая операция">
			{!transactionId ? (
				<TransactionsList name="transactionId" control={form.control} />
			) : (
				<CreateCashFlowForm
					onSuccess={modal.hide}
					transactionId={transactionId}
					architecturalProjectId={architecturalProjectId}
				/>
			)}
		</BaseDialogWrapper>
	);
});
