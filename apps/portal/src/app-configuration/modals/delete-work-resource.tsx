import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteWorkResource } from '@manage-easy/sdk/hooks/workResources';

import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const DeleteResourceOnWorkModal = NiceModal.create<{
	workId: number;
	resourceId: number;
}>(({ workId, resourceId }) => {
	const modal = useModal();

	const { mutateAsync: deleteMutation, isPending } = useDeleteWorkResource({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы уверенны, что хотите удалить ресурс из работы?"
			onSuccess={() => deleteMutation({ workId, resourceId })}
			isLoading={isPending}
		/>
	);
});
