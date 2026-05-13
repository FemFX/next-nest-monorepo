'use client';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';

const CreateSupplyRequestModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-supply-request').then(
		(e) => e.CreateSupplyRequestModal,
	),
);

export function CreateSupplyRequestButton({
	projectId,
}: {
	projectId?: number;
}) {
	return (
		// TODO
		<Can I="create" a="SupplyOrder">
			<CreateButton
				onClick={() =>
					NiceModal.show(CreateSupplyRequestModal, {
						projectId,
					})
				}
			>
				Новая заявка
			</CreateButton>
		</Can>
	);
}
