import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteWorkSubcontractor } from '@manage-easy/sdk/hooks/workSubcontractors';

import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const DeleteSubcontractorOnWorkModal = NiceModal.create<{
	workId: number;
	subcontractorId: number;
}>(({ workId, subcontractorId }) => {
	const modal = useModal();

	const { mutateAsync: deleteMutation, isPending } = useDeleteWorkSubcontractor(
		{
			mutation: {
				onSuccess: modal.hide,
			},
		},
	);

	return (
		<BaseConfirmDialog
			message="Вы уверенны, что хотите удалить субподрядчика из работы?"
			onSuccess={() => deleteMutation({ workId, subcontractorId })}
			isLoading={isPending}
		/>
	);
});
