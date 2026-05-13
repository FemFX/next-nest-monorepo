import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import { useGenerateProjectContract } from '@manage-easy/sdk/hooks/projects';

export const GenerateDocumentDialog = NiceModal.create<{ projectId: number }>(
	({ projectId }) => {
		const modal = useModal();

		const { mutateAsync: generateProjectContract, isPending } =
			useGenerateProjectContract({
				mutation: {
					onSuccess: modal.hide,
				},
			});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите сгенерировать новый шаблон?"
				onSuccess={async () => {
					const data = await generateProjectContract({ id: projectId });
					await saveFile(getStorageObjectViewUrl(data.object.id), data.title);
				}}
				isLoading={isPending}
			/>
		);
	},
);
