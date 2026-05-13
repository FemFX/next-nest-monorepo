import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteWork } from '@manage-easy/sdk/hooks/works';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteWorkDialog = NiceModal.create<{ workId: number }>(
	({ workId }) => {
		const modal = useModal();

		const { mutateAsync: deleteWork, isPending } = useDeleteWork({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить работу?"
				onSuccess={() => deleteWork({ id: workId })}
				isLoading={isPending}
			/>
		);
	},
);
