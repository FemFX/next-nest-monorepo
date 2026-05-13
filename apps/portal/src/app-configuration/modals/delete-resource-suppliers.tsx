import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteResourceSupplier } from '@manage-easy/sdk/hooks/resourceSuppliers';

import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const DeleteResourceSuppliersModal = NiceModal.create<{
	resourceId: number;
	supplierId: number;
}>(({ resourceId, supplierId }) => {
	const modal = useModal();

	const { mutateAsync: deleteMutation, isPending } = useDeleteResourceSupplier({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы уверенны, что хотите удалить поставщика из ресурса?"
			onSuccess={() => deleteMutation({ resourceId, supplierId })}
			isLoading={isPending}
		/>
	);
});
