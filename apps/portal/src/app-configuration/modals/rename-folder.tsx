import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { RenameFolderForm } from '@/app-configuration/forms/rename-folder-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const RenameFolderModal = NiceModal.create<{
	title: string;
	folderId: number;
}>(({ title: initialTitle, folderId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Переименовать папку" size="s">
			<RenameFolderForm
				initialTitle={initialTitle}
				folderId={folderId}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
