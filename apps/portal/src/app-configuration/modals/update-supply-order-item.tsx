import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { UpdateSupplyOrderItemForm } from '../forms/update-resource-order-item-form';

export const UpdateSupplyOrderItemModal = NiceModal.create<{
	itemId: number;
	maxQuantity: number;
	onReject: () => void;
}>(({ itemId, maxQuantity, onReject }) => {
	const modal = useModal();

	return (
		<DialogWrapper
			isOpen={modal.visible}
			title="Приемка"
			onClose={() => {
				onReject();
				modal.hide();
			}}
			size="m"
		>
			<UpdateSupplyOrderItemForm
				maxQuantity={maxQuantity}
				itemId={itemId}
				onSuccess={modal.hide}
			/>
		</DialogWrapper>
	);
});
