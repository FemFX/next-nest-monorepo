'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateSupplierOnResourceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-resource-supplier').then(
		(e) => e.CreateSupplierOnResourceModal,
	),
);

export function CreateSupplierOnResourceButton({
	resourceId,
}: {
	resourceId: number;
}) {
	return (
		<CreateButton
			onClick={() =>
				NiceModal.show(CreateSupplierOnResourceModal, { resourceId })
			}
		>
			Новый поставщик
		</CreateButton>
	);
}
