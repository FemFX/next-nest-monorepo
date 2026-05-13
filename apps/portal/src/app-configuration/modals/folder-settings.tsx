import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { FolderTreeEntity } from '@manage-easy/sdk/types';

import { UpdateFolderSettingsForm } from '@/app-configuration/forms/update-folder-settings-form';
import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';

export const FolderSettingsModal = NiceModal.create<{
	folderId: number;
	folder: Pick<
		FolderTreeEntity,
		'allowedFileTypes' | 'canCreateFiles' | 'canCreateFolders'
	>;
}>(({ folder, folderId }) => {
	const modal = useModal();

	return (
		<DialogWrapper
			size="s"
			isOpen={modal.visible}
			title="Настройки"
			onClose={() => modal.hide()}
		>
			<UpdateFolderSettingsForm
				folderId={folderId}
				folder={folder}
				onSuccess={() => modal.hide()}
			/>
		</DialogWrapper>
	);
});
