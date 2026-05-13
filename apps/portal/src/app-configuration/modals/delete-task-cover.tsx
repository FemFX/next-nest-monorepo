import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteTaskCoverDialog = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		const { mutateAsync: deleteCover, isPending } = useUpdateTask({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить обложку?"
				onSuccess={() => deleteCover({ id: taskId, data: { coverId: null } })}
				isLoading={isPending}
			/>
		);
	},
);
