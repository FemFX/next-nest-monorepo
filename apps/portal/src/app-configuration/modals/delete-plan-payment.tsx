import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeletePlanPayment } from '@manage-easy/sdk/hooks/planPayments';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeletePlanPaymentDialog = NiceModal.create<{ paymentId: number }>(
	({ paymentId }) => {
		const modal = useModal();

		const { mutateAsync: deletePlanPayment, isPending } = useDeletePlanPayment({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить платеж?"
				onSuccess={() => deletePlanPayment({ id: paymentId })}
				isLoading={isPending}
			/>
		);
	},
);
