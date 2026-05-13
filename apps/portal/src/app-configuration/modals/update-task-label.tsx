import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { TaskLabelEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { UpdateLabelForm } from '../forms/update-task-label-form';

export const UpdateTaskLabelModal = NiceModal.create<{
	onSuccess?: (data?: TaskLabelEntity) => void;
	initial: TaskLabelEntity;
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
