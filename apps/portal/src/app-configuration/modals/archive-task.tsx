import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const ArchiveTaskDialog = NiceModal.create<{
	taskId: number;
	isArchived?: boolean;
}>(({ taskId, isArchived }) => {
	const modal = useModal();

	const { mutateAsync: updateTask, isPending } = useUpdateTask({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите ${isArchived ? 'разархивировать' : 'архивировать'} задачу?`}
			onSuccess={() =>
				updateTask({ id: taskId, data: { isArchived: !isArchived } })
			}
			isLoading={isPending}
		/>
	);
});
