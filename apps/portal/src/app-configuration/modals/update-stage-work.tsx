import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { WorkOnStageEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { EditWorkOnStageForm } from '../forms/update-stage-work-form';

export const EditWorkOnStageModal = NiceModal.create<{
	workOnStage: WorkOnStageEntity;
}>(({ workOnStage }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактирование связи">
			<EditWorkOnStageForm workOnStage={workOnStage} onClose={modal.hide} />
		</BaseDialogWrapper>
	);
});
