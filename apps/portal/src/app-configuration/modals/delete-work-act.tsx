import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteWorkAct } from '@manage-easy/sdk/hooks/workActs';

export const DeleteWorkActDialog = NiceModal.create<{
	actId: number;
}>(({ actId }) => {
	const modal = useModal();

	const { mutateAsync: deleteWorkAct, isPending } = useDeleteWorkAct({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить акт работы?"
			onSuccess={() => deleteWorkAct({ id: actId })}
			isLoading={isPending}
		/>
	);
});
