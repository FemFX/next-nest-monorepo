import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const JoinResourceRequestsDialog = NiceModal.create<{
	ids: number[];
	onSuccess?: () => void;
}>(({ ids, onSuccess }) => {
	const modal = useModal();

	// const { mutateAsync: join, isPending } = useJoinResourceRequests({
	// 	mutation: {
	// 		onSuccess: async () => {
	// 			onSuccess?.();
	// 			await modal.hide();
	// 		},
	// 	},
	// });

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите объединить запросы на ресурс?"
			// onSuccess={() => join({ data: { ids } })}
			// isLoading={isPending}
			onSuccess={() => {}}
			isLoading={false}
		/>
	);
});
