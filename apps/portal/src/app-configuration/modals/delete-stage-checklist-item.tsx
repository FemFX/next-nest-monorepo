import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useUpdateStage } from '@manage-easy/sdk/hooks/stages';

export const DeleteStageChecklistItemDialog = NiceModal.create<{
	index: number;
	checklistItems: string[];
	stageId: number;
}>(({ index, checklistItems, stageId }) => {
	const modal = useModal();

	const { mutateAsync: updateStage, isPending } = useUpdateStage({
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
				await updateStage({
					id: stageId,
					data: {
						checklistItems: newItems,
					},
				});
			}}
			isLoading={isPending}
		/>
	);
});
