import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteTaskEntity } from '@manage-easy/sdk/hooks/tasksEntities';
import type { TaskableEntity } from '@manage-easy/sdk/types';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteTaskEntityDialog = NiceModal.create<{
	taskId: number;
	entityId: number;
	entityType: TaskableEntity;
}>(({ taskId, entityId, entityType }) => {
	const modal = useModal();

	const { mutateAsync: deleteTaskEntity, isPending } = useDeleteTaskEntity({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить связь?"
			onSuccess={() => deleteTaskEntity({ taskId, entityId, entityType })}
			isLoading={isPending}
		/>
	);
});
