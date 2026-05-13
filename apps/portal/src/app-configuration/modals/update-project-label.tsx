import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ProjectLabelEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateLabelForm } from '../forms/update-project-label-form';

export const UpdateProjectLabelModal = NiceModal.create<{
	onSuccess?: (data?: ProjectLabelEntity) => void;
	initial: ProjectLabelEntity;
}>(({ onSuccess, initial }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Обновить метку">
			<UpdateLabelForm
				initial={initial}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
