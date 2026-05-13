import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';

export const DeleteArchitecturalProjectDialog = NiceModal.create<{
	architecturalProjectId: number;
}>(({ architecturalProjectId }) => {
	const modal = useModal();

	const { mutateAsync: deleteArchitecturalProject, isPending } =
		useDeleteArchitecturalProject({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить архитектурный проект?"
			onSuccess={() =>
				deleteArchitecturalProject({ id: architecturalProjectId })
			}
			isLoading={isPending}
		/>
	);
});
