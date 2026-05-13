import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useUpdateProject } from '@manage-easy/sdk/hooks/projects';

export const DeleteProjectCoverDialog = NiceModal.create<{ projectId: number }>(
	({ projectId }) => {
		const modal = useModal();

		const { mutateAsync: deleteCover, isPending } = useUpdateProject({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить обложку?"
				onSuccess={() =>
					deleteCover({ id: projectId, data: { coverId: null } })
				}
				isLoading={isPending}
			/>
		);
	},
);
