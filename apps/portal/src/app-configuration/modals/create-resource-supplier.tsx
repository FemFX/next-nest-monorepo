import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { CreateResourceSupplierForm } from '../forms/create-resource-supplier-form';

export const CreateSupplierOnResourceModal = NiceModal.create<{
	resourceId: number;
}>(({ resourceId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Добавление поставщика к ресурсу" size="s">
			<CreateResourceSupplierForm
				resourceId={resourceId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
