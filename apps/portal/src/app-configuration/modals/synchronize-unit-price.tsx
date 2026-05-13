import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useSynchronizeUnitPricesByProject } from '@manage-easy/sdk/hooks/projects';

export const SynchronizeUnitPriceDialog = NiceModal.create<{
	projectId: number;
}>(({ projectId }) => {
	const modal = useModal();
	const { mutateAsync: synchronizeUnitPrice, isPending } =
		useSynchronizeUnitPricesByProject({
			mutation: {
				onSuccess: modal.hide,
			},
		});
	return (
		<BaseConfirmDialog
			message="Вы уверенны, что хотите актуализировать цены? Это действие  не обратимо."
			onSuccess={() => synchronizeUnitPrice({ id: projectId })}
			isLoading={isPending}
		/>
	);
});
