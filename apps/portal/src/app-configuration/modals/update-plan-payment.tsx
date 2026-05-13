import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { UpdatePlanPaymentForm } from '../forms/update-plan-payment-form';

export const UpdatePlanPaymentModal = NiceModal.create<{
	paymentId: number;
}>(({ paymentId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Редактировать этап оплаты" size="m">
			<UpdatePlanPaymentForm id={paymentId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
