import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { CreateDocumentTemplateForm } from '../forms/create-document-template-form';

export const CreateDocumentTemplateModal = NiceModal.create(() => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Новый шаблон">
			<CreateDocumentTemplateForm onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
