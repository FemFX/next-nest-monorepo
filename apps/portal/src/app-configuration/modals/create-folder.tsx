import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateFolderForm } from '@/app-configuration/forms/create-folder-form';

import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const NewFolderModal = NiceModal.create<{ parentId: number }>(
	({ parentId }) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper size="s" title="Новая папка">
				<CreateFolderForm parentId={parentId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	},
);
