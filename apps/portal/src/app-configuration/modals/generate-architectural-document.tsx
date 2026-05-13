import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import { useGenerateArchitecturalProjectContract } from '@manage-easy/sdk/hooks/architecturalProjects';

export const GenerateArchitecturalDocumentDialog = NiceModal.create<{
	projectId: number;
}>(({ projectId }) => {
	const modal = useModal();

	const { mutateAsync: generateArchitecturalProjectContract, isPending } =
		useGenerateArchitecturalProjectContract({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите сгенерировать новый шаблон?"
			onSuccess={async () => {
				const data = await generateArchitecturalProjectContract({
					id: projectId,
				});
				await saveFile(getStorageObjectViewUrl(data.object.id), data.title);
			}}
			isLoading={isPending}
		/>
	);
});
