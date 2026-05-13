import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteContact } from '@manage-easy/sdk/hooks/contacts';

export const DeleteContactDialog = NiceModal.create<{
	contactId: number;
}>(({ contactId }) => {
	const modal = useModal();

	const { mutateAsync: deleteContact, isPending } = useDeleteContact({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить контакт?"
			onSuccess={() => deleteContact({ id: contactId })}
			isLoading={isPending}
		/>
	);
});
