import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteArchitecturalProjectMember } from '@manage-easy/sdk/hooks/architecturalProjectMembers';

export const DeleteArchitecturalProjectMemberDialog = NiceModal.create<{
	projectId: number;
	userId: number;
	displayName: string;
}>(({ projectId, userId, displayName }) => {
	const modal = useModal();

	const { mutateAsync: deleteProjectMember, isPending } =
		useDeleteArchitecturalProjectMember({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message={`Вы действительно хотите удалить участника "${displayName}"?`}
			onSuccess={() => deleteProjectMember({ projectId, userId })}
			isLoading={isPending}
		/>
	);
});
