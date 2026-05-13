import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeletePaymentStage } from '@manage-easy/sdk/hooks/paymentStages';

export const DeletePaymentStageDialog = NiceModal.create<{ paymentId: number }>(
	({ paymentId }) => {
		const modal = useModal();

		const { mutateAsync: deletePaymentStage, isPending } =
			useDeletePaymentStage({
				mutation: {
					onSuccess: modal.hide,
				},
			});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить этап оплаты?"
				onSuccess={() => deletePaymentStage({ id: paymentId })}
				isLoading={isPending}
			/>
		);
	},
);
