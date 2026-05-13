import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteCounterparty } from '@manage-easy/sdk/hooks/counterparties';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteCounterpartyDialog = NiceModal.create<{
	counterpartyId: number;
}>(({ counterpartyId }) => {
	const modal = useModal();

	const { mutateAsync: deleteCounterparty, isPending } = useDeleteCounterparty({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить контрагента?"
			onSuccess={() => deleteCounterparty({ id: counterpartyId })}
			isLoading={isPending}
		/>
	);
});
