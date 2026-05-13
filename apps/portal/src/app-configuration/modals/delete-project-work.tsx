import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useDeleteProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { useQueryClient } from '@tanstack/react-query';

export const DeleteProjectWorkDialog = NiceModal.create<{
	projectId: number;
	workId: number;
}>(({ workId, projectId }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

	const { mutateAsync: deleteWork, isPending } = useDeleteProjectWork({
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
			message="Вы действительно хотите удалить работу?"
			onSuccess={() => deleteWork({ id: workId })}
			isLoading={isPending}
		/>
	);
});
