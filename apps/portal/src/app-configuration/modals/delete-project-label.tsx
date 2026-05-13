import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteProjectLabel } from '@manage-easy/sdk/hooks/projectLabels';

export const DeleteLabelDialog = NiceModal.create<{ labelId: number }>(
	({ labelId }) => {
		const modal = useModal();

		const { mutateAsync: deleteLabel, isPending } = useDeleteProjectLabel({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить метку?"
				onSuccess={() => deleteLabel({ id: labelId })}
				isLoading={isPending}
			/>
		);
	},
);
