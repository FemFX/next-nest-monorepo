import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteLabelOnTask } from '@manage-easy/sdk/hooks/tasks';

export const DeleteLabelOnTaskDialog = NiceModal.create<{
	labelId: number;
	taskId: number;
}>(({ labelId, taskId }) => {
	const modal = useModal();

	const { mutateAsync: deleteLabel, isPending } = useDeleteLabelOnTask({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить метку?"
			onSuccess={() => deleteLabel({ labelId, taskId })}
			isLoading={isPending}
		/>
	);
});
