import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { FileEntity } from '@manage-easy/sdk/types';

export const ChangeFileVisibilityDialog = NiceModal.create<{
	file: FileEntity;
	stageId?: number;
}>(({ file, stageId }) => {
	const modal = useModal();

	// const { mutateAsync: changeVisibility, isPending } = useChangeFileVisibility({
	// 	mutation: {
	// 		onSuccess: modal.hide,
	// 	},
	// });

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите сменить видимость файла?"
			onSuccess={() => {
				if (stageId) {
					// changeVisibility({
					// 	fileId: file.id,
					// 	data: { isPublic: !file.isPublic, stageId },
					// });
				}
			}}
			// isLoading={isPending}
		/>
	);
});
