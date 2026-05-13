import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteLabelOnArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';

export const DeleteArchitecturalProjectLabelDialog = NiceModal.create<{
	labelId: number;
	projectId: number;
}>(({ labelId, projectId }) => {
	const modal = useModal();

	const { mutateAsync: deleteLabel, isPending } =
		useDeleteLabelOnArchitecturalProject({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить метку?"
			onSuccess={() => deleteLabel({ labelId, projectId })}
			isLoading={isPending}
		/>
	);
});
