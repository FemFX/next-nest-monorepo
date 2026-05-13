import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteProjectContact } from '@manage-easy/sdk/hooks/projectContacts';

export const DeleteProjectContactDialog = NiceModal.create<{
	projectId: number;
	contactId: number;
	fullName: string;
}>(({ projectId, contactId, fullName }) => {
	const modal = useModal();

	const { mutateAsync: deleteProjectContact, isPending } =
		useDeleteProjectContact({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите удалить контакт "${fullName}"?`}
			onSuccess={() => deleteProjectContact({ projectId, contactId })}
			isLoading={isPending}
		/>
	);
});
