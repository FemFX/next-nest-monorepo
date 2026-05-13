import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteSupplyRequest } from '@manage-easy/sdk/hooks/supplyRequests';

export const DeleteSupplyRequestDialog = NiceModal.create<{
	requestId: number;
}>(({ requestId }) => {
	const modal = useModal();

	const { mutateAsync: deleteSupplyRequest, isPending } =
		useDeleteSupplyRequest({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить заявку?"
			onSuccess={() => deleteSupplyRequest({ id: requestId })}
			isLoading={isPending}
		/>
	);
});
