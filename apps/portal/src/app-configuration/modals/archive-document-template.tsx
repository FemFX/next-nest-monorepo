import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUpdateConfigurationDocumentTemplate } from '@manage-easy/sdk/hooks/documentTemplates';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const ArchiveConfigurationDocumentTemplateDialog = NiceModal.create<{
	documentId: string;
}>(({ documentId }) => {
	const modal = useModal();

	const { mutateAsync: updateDocumentTemplate, isPending } =
		useUpdateConfigurationDocumentTemplate({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите архивировать шаблон документа?"
			onSuccess={() =>
				updateDocumentTemplate({
					id: Number(documentId),
					data: { isArchived: true },
				})
			}
			isLoading={isPending}
		/>
	);
});
