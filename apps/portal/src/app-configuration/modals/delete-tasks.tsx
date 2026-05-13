import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteTasks } from '@manage-easy/sdk/hooks/tasks';

import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const DeleteTasksDialog = NiceModal.create<{ taskIDs: number[] }>(
	({ taskIDs }) => {
		const modal = useModal();

		const { mutateAsync: deleteTasks, isPending } = useDeleteTasks({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить задачи?"
				onSuccess={() => deleteTasks({ data: { ids: taskIDs } })}
				isLoading={isPending}
			/>
		);
	},
);
