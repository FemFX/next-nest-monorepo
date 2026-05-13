import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { TransactionType } from '@manage-easy/sdk/types';
import { CreateCashFlowForm } from '../forms/create-cash-flow-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateCashFlowModal = NiceModal.create<{
	transactionId?: number;
	planPaymentId?: number;
	projectId?: number;
	architecturalProjectId?: number;
	onSuccess?: () => void;
	transactionType?: TransactionType;
}>(
	({
		planPaymentId,
		onSuccess,
		architecturalProjectId,
		projectId,
		transactionId,
		transactionType,
	}) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper size="m" title="Движение денежных средств">
				<CreateCashFlowForm
					onSuccess={async () => {
						onSuccess?.();
						await modal.hide();
					}}
					transactionId={transactionId}
					planPaymentId={planPaymentId}
					projectId={projectId}
					architecturalProjectId={architecturalProjectId}
					transactionType={transactionType}
				/>
			</BaseDialogWrapper>
		);
	},
);
