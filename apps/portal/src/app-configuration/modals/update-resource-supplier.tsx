import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { SupplierOnResourceEntity } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { EditSupplierOnResourceForm } from '../forms/update-resource-supplier-form';

export const EditSupplierOnResourceModal = NiceModal.create<{
	supplierOnResource: SupplierOnResourceEntity;
}>(({ supplierOnResource }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактирование связи">
			<EditSupplierOnResourceForm
				supplierOnResource={supplierOnResource}
				onClose={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
