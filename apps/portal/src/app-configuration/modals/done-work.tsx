import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { ProjectWorkStatus } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

export const DoneProjectWorkDialog = NiceModal.create<{
	workId: number;
	projectId: number;
}>(({ workId, projectId }) => {
	const modal = useModal();
	const queryClient = useQueryClient();
	const { mutateAsync: updateWork, isPending } = useUpdateProjectWork({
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
			message="Вы действительно хотите завершить работу?"
			onSuccess={() =>
				updateWork({ id: workId, data: { status: ProjectWorkStatus.Done } })
			}
			isLoading={isPending}
		/>
	);
});
