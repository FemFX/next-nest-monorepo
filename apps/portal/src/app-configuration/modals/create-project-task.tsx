import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from '@gravity-ui/uikit';

import { CreateProjectTaskForm } from '../forms/create-project-task-form';

export const CreateProjectTaskModal = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		return (
			<Dialog
				open={modal.visible}
				onClose={modal.hide}
				hasCloseButton={false}
				size="m"
			>
				<CreateProjectTaskForm taskId={taskId} onSuccess={modal.hide} />
			</Dialog>
		);
	},
);
