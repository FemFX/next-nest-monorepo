import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteFile } from '@manage-easy/sdk/hooks/files';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteFileDialog = NiceModal.create<{ fileId: number }>(
	({ fileId }) => {
		const modal = useModal();

		const { mutateAsync: deleteFile, isPending } = useDeleteFile({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить файл?"
				onSuccess={() => deleteFile({ id: fileId })}
				isLoading={isPending}
			/>
		);
	},
);
