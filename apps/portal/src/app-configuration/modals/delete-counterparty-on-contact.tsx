import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteCounterpartyContact } from '@manage-easy/sdk/hooks/counterpartyContacts';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteCounterpartyOnContactDialog = NiceModal.create<{
	contactId: number;
	counterpartyId: number;
}>(({ contactId, counterpartyId }) => {
	const modal = useModal();

	const { mutateAsync: deleteCounterpartyContact, isPending } =
		useDeleteCounterpartyContact({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить контакт?"
			onSuccess={() => deleteCounterpartyContact({ contactId, counterpartyId })}
			isLoading={isPending}
		/>
	);
});
