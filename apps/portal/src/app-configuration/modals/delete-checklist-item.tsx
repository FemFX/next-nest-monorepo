import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteChecklistItem } from '@manage-easy/sdk/hooks/taskChecklistItems';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteChecklistItemDialog = NiceModal.create<{
	itemId: number;
}>(({ itemId }) => {
	const modal = useModal();

	const { mutateAsync: deleteChecklistItem, isPending } =
		useDeleteChecklistItem({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить пункт чек-листа?"
			onSuccess={() => deleteChecklistItem({ id: itemId })}
			isLoading={isPending}
		/>
	);
});
