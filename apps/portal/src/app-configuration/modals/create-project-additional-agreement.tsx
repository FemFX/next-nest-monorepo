import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { NewAgreementForm } from '@/app-configuration/forms/create-project-additional-agreement-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateProjectAgreementModal = NiceModal.create<{
	projectId: number;
}>(({ projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новое дополнительное соглашение">
			<NewAgreementForm projectId={projectId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
