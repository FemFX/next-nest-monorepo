import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteUnitMeasure } from '@manage-easy/sdk/hooks/unitMeasures';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteUnitMeasureDialog = NiceModal.create<{
	unitMeasureId: number;
}>(({ unitMeasureId }) => {
	const modal = useModal();

	const { mutateAsync: deleteUnitMeasure, isPending } = useDeleteUnitMeasure({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить единицу измерения?"
			onSuccess={() => deleteUnitMeasure({ id: unitMeasureId })}
			isLoading={isPending}
		/>
	);
});
