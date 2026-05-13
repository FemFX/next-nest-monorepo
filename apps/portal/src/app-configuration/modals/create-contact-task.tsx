import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from '@gravity-ui/uikit';

import { CreateContactTaskForm } from '../forms/create-contact-task-form';

export const CreateContactTaskModal = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		return (
			<Dialog
				open={modal.visible}
				onClose={modal.hide}
				hasCloseButton={false}
				size="m"
			>
				<CreateContactTaskForm taskId={taskId} onSuccess={modal.hide} />
			</Dialog>
		);
	},
);
