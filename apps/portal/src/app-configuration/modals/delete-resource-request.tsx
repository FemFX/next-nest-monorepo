import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { useDeleteProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { BaseConfirmDialog } from './_base/base-confirm-dialog';
// TODO
export const DeleteResourceRequestsModal = NiceModal.create<{
	ids: number[];
	onSuccess?: () => void;
}>(({ ids, onSuccess }) => {
	const modal = useModal();

	const { mutateAsync: deleteMutation, isPending } = useDeleteProjectResource({
		// mutation: {
		//   onSuccess: modal.hide,
		// },
	});

	return (
		<BaseConfirmDialog
			message="Вы уверены, что хотите удалить запросы?"
			onSuccess={async () => {
				// TODO: change to bulk
				await Promise.all(ids.map((id) => deleteMutation({ id }))).then(() => {
					modal.hide();
					onSuccess?.();
				});
			}}
			isLoading={isPending}
		/>
	);
});
