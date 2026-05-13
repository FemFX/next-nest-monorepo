import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';

export const UpdateTaskCoverModal = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		const { mutateAsync: updateTask } = useUpdateTask({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<UploadManagerModal
				isOpen={modal.visible}
				onClose={modal.hide}
				onSuccess={async (objects) => {
					await updateTask({
						id: taskId,
						data: { coverId: objects[0].id },
					});
				}}
				options={{
					accept: {
						'image/*': [],
					},
				}}
			/>
		);
	},
);
