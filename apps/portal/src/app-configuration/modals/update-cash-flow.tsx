import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { CashFlowEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateCashFlowForm } from '../forms/update-cash-flow-form';

export const UpdateCashFlowModal = NiceModal.create<{
	onSuccess?: (data?: CashFlowEntity) => void;
	initial: Partial<CashFlowEntity>;
	cashFlowId: number;
}>(({ onSuccess, initial, cashFlowId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Обновить ДДС">
			<UpdateCashFlowForm
				id={cashFlowId}
				initial={initial}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
