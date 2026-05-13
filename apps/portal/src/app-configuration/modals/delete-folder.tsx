import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteFolder } from '@manage-easy/sdk/hooks/folders';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteFolderDialog = NiceModal.create<{
	folderId: number;
	onSuccess?: () => void;
}>(({ folderId, onSuccess }) => {
	const modal = useModal();

	const { mutateAsync: deleteFolder, isPending } = useDeleteFolder({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				await modal.hide();
			},
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить папку?"
			onSuccess={() => {
				onSuccess?.();
				return deleteFolder({ id: folderId });
			}}
			isLoading={isPending}
		/>
	);
});
