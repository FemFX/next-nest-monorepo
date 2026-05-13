import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useQueryClient } from '@tanstack/react-query';

export const DiffResourcePriceDialog = NiceModal.create<{
	resourceId: number;
	newPrice: number;
	projectId: number;
}>(({ resourceId, newPrice, projectId }) => {
	const queryClient = useQueryClient();
	const modal = useModal();

	const { mutateAsync: updateResource, isPending } = useUpdateProjectResource({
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
				updateResource({ id: resourceId, data: { unitPrice: newPrice } })
			}
			isLoading={isPending}
		/>
	);
});
