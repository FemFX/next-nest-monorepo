import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useUpdateWork } from '@manage-easy/sdk/hooks/works';

export const DeleteWorkChecklistItemDialog = NiceModal.create<{
	index: number;
	checklistItems: string[];
	workId: number;
}>(({ index, workId, checklistItems }) => {
	const modal = useModal();

	const { mutateAsync: updateWork, isPending } = useUpdateWork({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить пункт чек-листа?"
			onSuccess={async () => {
				const newItems = [...checklistItems];
				newItems.splice(index, 1);
				await updateWork({
					id: workId,
					data: {
						checklistItems: newItems,
					},
				});
			}}
			isLoading={isPending}
		/>
	);
});
