import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateStageForm } from '@/app-configuration/forms/create-stage-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateStageModal = NiceModal.create(() => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый этап" size="s">
			<CreateStageForm onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
