import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { useDeleteFiles } from '@manage-easy/sdk/hooks/files';
import { useDeleteFolders } from '@manage-easy/sdk/hooks/folders';
import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const DeleteStorageItemsModal = NiceModal.create<{
	items: { id: number; type: string }[];
	onSuccess?: () => void;
}>(({ items, onSuccess }) => {
	const modal = useModal();

	const { mutateAsync: deleteFiles, isPending: isDeletingFiles } =
		useDeleteFiles({
			mutation: {
				onSuccess: async () => {
					onSuccess?.();
					return modal.hide();
				},
			},
		});
	const { mutateAsync: deleteFolders, isPending: isDeletingFolders } =
		useDeleteFolders({
			mutation: {
				onSuccess: async () => {
					onSuccess?.();
					return modal.hide();
				},
			},
		});

	const fileIds = (items ?? [])
		.filter((item) => item.type !== 'folder')
		.map((item) => item.id);
	const folderIds = (items ?? [])
		.filter((item) => item.type === 'folder')
		.map((item) => item.id);

	return (
		<BaseConfirmDialog
			message="Вы уверены, что хотите удалить файлы/папки?"
			onSuccess={async () => {
				if (folderIds.length > 0) {
					await deleteFolders({ data: { ids: folderIds } });
				}
				if (fileIds.length > 0) {
					await deleteFiles({ data: { ids: fileIds } });
				}
			}}
			isLoading={isDeletingFiles || isDeletingFolders}
		/>
	);
});
