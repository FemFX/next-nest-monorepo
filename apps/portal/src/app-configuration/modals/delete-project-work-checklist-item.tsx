import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteProjectWorkChecklistItem } from '@manage-easy/sdk/hooks/projectWorkChecklistItems';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useQueryClient } from '@tanstack/react-query';

export const DeleteProjectWorkChecklistItemDialog = NiceModal.create<{
	itemId: number;
	projectId: number;
}>(({ itemId, projectId }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

	const { mutateAsync: deleteChecklistItem, isPending } =
		useDeleteProjectWorkChecklistItem({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
					await modal.hide();
				},
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить пункт чек-листа?"
			onSuccess={() => deleteChecklistItem({ id: itemId })}
			isLoading={isPending}
		/>
	);
});
