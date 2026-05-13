import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteTask } from '@manage-easy/sdk/hooks/tasks';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteTaskDialog = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		const { mutateAsync: deleteTask, isPending } = useDeleteTask({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить задачу?"
				onSuccess={() => deleteTask({ id: taskId })}
				isLoading={isPending}
			/>
		);
	},
);
