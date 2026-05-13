import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
// import { saveFile } from '@/utils/save-file';
import { useGenerateProjectAgreementDocument } from '@manage-easy/sdk/hooks/projectAgreements';

export const GenerateAgreementDialog = NiceModal.create<{
	projectId: number;
	agreementId: number;
}>(({ projectId, agreementId }) => {
	const modal = useModal();

	const { mutateAsync: generateAgreementDocument, isPending } =
		useGenerateProjectAgreementDocument({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите сгенерировать новый шаблон?"
			onSuccess={async () => {
				const data = await generateAgreementDocument({
					id: agreementId,
				});
				await saveFile(getStorageObjectViewUrl(data.object.id), data.title);
			}}
			isLoading={isPending}
		/>
	);
});
