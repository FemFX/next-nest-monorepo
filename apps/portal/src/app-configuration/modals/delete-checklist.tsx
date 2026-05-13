import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteTaskChecklist } from '@manage-easy/sdk/hooks/taskChecklists';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteChecklistDialog = NiceModal.create<{ checklistId: number }>(
	({ checklistId }) => {
		const modal = useModal();

		const { mutateAsync: deleteChecklist, isPending } = useDeleteTaskChecklist({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить чек-лист?"
				onSuccess={() => deleteChecklist({ id: checklistId })}
				isLoading={isPending}
			/>
		);
	},
);
