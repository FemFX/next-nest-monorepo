import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateStageWorkForm } from '@/app-configuration/forms/create-stage-work-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateWorkOnStageModal = NiceModal.create<{ stageId: number }>(
	({ stageId }) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper title="Добавление работы в этап" size="m">
				<CreateStageWorkForm stageId={stageId} onSuccess={modal.hide} />
			</BaseDialogWrapper>
		);
	},
);
