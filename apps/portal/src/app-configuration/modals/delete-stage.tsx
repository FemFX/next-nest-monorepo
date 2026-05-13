import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteStage } from '@manage-easy/sdk/hooks/stages';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteStageDialog = NiceModal.create<{ stageId: number }>(
	({ stageId }) => {
		const modal = useModal();

		const { mutateAsync: deleteStage, isPending } = useDeleteStage({
			mutation: {
				onSuccess: modal.hide,
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить этап?"
				onSuccess={() => deleteStage({ id: stageId })}
				isLoading={isPending}
			/>
		);
	},
);
