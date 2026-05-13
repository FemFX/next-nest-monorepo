import { CreateProjectContactForm } from '@/app-configuration/forms/create-project-contact-form';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateProjectContactModal = NiceModal.create<{
	projectId: number;
}>(({ projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый контакт" size="s">
			<CreateProjectContactForm projectId={projectId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
