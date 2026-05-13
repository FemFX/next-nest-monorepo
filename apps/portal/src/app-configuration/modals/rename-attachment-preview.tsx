'use client';
import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { Button, TextInput } from '@gravity-ui/uikit';
import { useState } from 'react';

export const RenameAttachmentPreviewDialog = NiceModal.create<{
	title: string;
	onConfirm: (newTitle: string) => void;
}>(({ title: initialTitle, onConfirm }) => {
	const modal = useModal();

	const [newTitle, setNewTitle] = useState(initialTitle);

	const handleConfirm = () => {
		onConfirm(newTitle);
		modal.hide();
	};

	return (
		<BaseDialogWrapper title="Переименовать файл" size="s">
			<TextInput
				value={newTitle}
				onChange={(e) => setNewTitle(e.target.value)}
				autoFocus
				placeholder="Введите новое имя файла"
			/>
			<div className="mt-4 flex justify-end gap-2">
				<Button view="action" onClick={handleConfirm}>
					Переименовать
				</Button>
			</div>
		</BaseDialogWrapper>
	);
});
