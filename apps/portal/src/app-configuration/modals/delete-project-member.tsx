import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteProjectMember } from '@manage-easy/sdk/hooks/projectMembers';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteProjectMemberDialog = NiceModal.create<{
	projectId: number;
	userId: number;
	displayName: string;
}>(({ projectId, userId, displayName }) => {
	const modal = useModal();

	const { mutateAsync: deleteProjectMember, isPending } =
		useDeleteProjectMember({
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
