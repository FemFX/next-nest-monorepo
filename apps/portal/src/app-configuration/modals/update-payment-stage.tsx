import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdatePaymentStageForm } from '../forms/update-payment-stage-form';

export const UpdatePaymentStageModal = NiceModal.create<{
	paymentId: number;
}>(({ paymentId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Редактировать этап оплаты" size="m">
			<UpdatePaymentStageForm id={paymentId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
