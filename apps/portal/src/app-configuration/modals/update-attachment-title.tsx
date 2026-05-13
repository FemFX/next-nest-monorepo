import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button, TextInput } from '@gravity-ui/uikit';
import { useUpdateAttachment } from '@manage-easy/sdk/hooks/attachments';

import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const UpdateAttachmentTitle = NiceModal.create<{
	title: string;
	attachmentId: number;
	onSuccess?: () => void;
}>(({ attachmentId, title, onSuccess }) => {
	const modal = useModal();
	const [newName, setNewName] = useState(title);
	const { mutateAsync: updateAttachment } = useUpdateAttachment({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				await modal.hide();
			},
		},
	});

	return (
		<BaseDialogWrapper size="s" title="Изменить название">
			<TextInput
				size="l"
				value={newName}
				onChange={(e) => setNewName(e.target.value)}
			/>
			<div className="flex gap-3">
				<Button
					size="l"
					className="mt-3"
					view="action"
					onClick={() =>
						updateAttachment({ id: attachmentId, data: { title: newName } })
					}
				>
					Сохранить
				</Button>
				<Button size="l" className="mt-3" onClick={modal.hide}>
					Отмена
				</Button>
			</div>
		</BaseDialogWrapper>
	);
});
