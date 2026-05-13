import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { TaskLabelEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateTaskLabelForm } from '../forms/create-task-label-form';

export const CreateLabelModal = NiceModal.create<{
	onSuccess?: (data: TaskLabelEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Новая метка">
			<CreateTaskLabelForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
