import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const JoinWorkRequestsDialog = NiceModal.create<{
	ids: number[];
	onSuccess?: () => void;
}>(({ ids, onSuccess }) => {
	const modal = useModal();

	// const { mutateAsync: join, isPending } = useJoinWorkRequests({
	// 	mutation: {
	// 		onSuccess: async () => {
	// 			onSuccess?.();
	// 			await modal.hide();
	// 		},
	// 	},
	// });

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите объединить потребности?"
			onSuccess={() => {}}
			isLoading={false}
			// onSuccess={() => join({ data: { ids } })}
			// isLoading={isPending}
		/>
	);
});
