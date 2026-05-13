import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateCashFlowForm } from '@/app-configuration/forms/create-cash-flow-form';
import { TransactionsList } from '@/app-configuration/lists/transactions-list';
import { Dialog, useMobile } from '@gravity-ui/uikit';
import { useForm } from '@manage-easy/hook-forms';
import { TransactionType } from '@manage-easy/sdk/types';
import { DialogWrapper } from '../ui/dialogs/dialog-wrapper';

export const CreateFinanceTransactionModal = NiceModal.create<{
	projectId?: number;
	architecturalProjectId?: number;
	type?: TransactionType;
}>(({ projectId, type, architecturalProjectId }) => {
	const form = useForm<{ transactionId: number }>({ mode: 'onChange' });
	const modal = useModal();
	const transactionId = form.watch('transactionId');
	const isMobile = useMobile();
	function onClose() {
		form.reset();
		return modal.hide();
	}
	return (
		<>
			{!transactionId ? (
				<Dialog
					open={modal.visible}
					onClose={onClose}
					hasCloseButton={false}
					size={isMobile ? undefined : 'm'}
				>
					<TransactionsList
						type={type}
						name="transactionId"
						control={form.control}
					/>
				</Dialog>
			) : (
				<DialogWrapper
					isOpen={modal.visible}
					title="Новая операция"
					onClose={onClose}
					size="m"
				>
					<CreateCashFlowForm
						onSuccess={onClose}
						transactionId={transactionId}
						projectId={projectId}
						architecturalProjectId={architecturalProjectId}
					/>
				</DialogWrapper>
			)}
		</>
	);
});
