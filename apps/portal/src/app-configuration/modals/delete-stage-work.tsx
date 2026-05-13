import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteStageWork } from '@manage-easy/sdk/hooks/stageWorks';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteWorkOnStageModal = NiceModal.create<{
	workId: number;
	stageId: number;
}>(({ workId, stageId }) => {
	const modal = useModal();

	const { mutateAsync: deleteMutation, isPending } = useDeleteStageWork({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			onSuccess={() => deleteMutation({ stageId, workId })}
			message="Вы уверенны, что хотите удалить работу из этапа?"
			isLoading={isPending}
		/>
	);
});
