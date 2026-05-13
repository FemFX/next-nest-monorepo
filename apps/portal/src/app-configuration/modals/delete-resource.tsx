import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteResource } from '@manage-easy/sdk/hooks/resources';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteResourceDialog = NiceModal.create<{ resourceId: number }>(
	({ resourceId }) => {
		const modal = useModal();

		const { mutateAsync: deleteResource, isPending } = useDeleteResource({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить работу?"
				onSuccess={() => deleteResource({ id: resourceId })}
				isLoading={isPending}
			/>
		);
	},
);
