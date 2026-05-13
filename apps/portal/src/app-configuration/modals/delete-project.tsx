import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteProject } from '@manage-easy/sdk/hooks/projects';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteProjectDialog = NiceModal.create<{ projectId: number }>(
	({ projectId }) => {
		const modal = useModal();

		const { mutateAsync: deleteProject, isPending } = useDeleteProject({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить проект?"
				onSuccess={() => deleteProject({ id: projectId })}
				isLoading={isPending}
			/>
		);
	},
);
