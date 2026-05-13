import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteCashFlow } from '@manage-easy/sdk/hooks/cashFlows';

export const DeleteCashFlowDialog = NiceModal.create<{
	cashFlowId: number;
	onSuccess?: () => void;
}>(({ cashFlowId, onSuccess }) => {
	const modal = useModal();

	const { mutateAsync: deleteCashFlow, isPending } = useDeleteCashFlow({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				await modal.hide();
			},
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить ДДС?"
			onSuccess={() => deleteCashFlow({ id: cashFlowId })}
			isLoading={isPending}
		/>
	);
});
