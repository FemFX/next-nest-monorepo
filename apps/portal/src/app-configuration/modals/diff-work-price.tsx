import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { useQueryClient } from '@tanstack/react-query';

export const DiffWorkPriceDialog = NiceModal.create<{
	workId: number;
	newPrice: number;
	projectId: number;
}>(({ workId, newPrice, projectId }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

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
			message="Вы уверенны, что хотите актуализировать цену?"
			onSuccess={() =>
				updateWork({ id: workId, data: { unitPrice: newPrice } })
			}
			isLoading={isPending}
		/>
	);
});
