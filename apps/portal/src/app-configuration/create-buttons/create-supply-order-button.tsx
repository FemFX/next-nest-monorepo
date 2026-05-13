'use client';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';

const CreateSupplyOrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-supply-order').then(
		(e) => e.CreateSupplyOrderModal,
	),
);

export function CreateSupplyOrderButton({
	projectId,
	resources,
}: {
	projectId?: number;
	resources: ProjectResourceEntity[];
}) {
	return (
		<Can I="create" a="SupplyOrder">
			<CreateButton
				onClick={() =>
					NiceModal.show(CreateSupplyOrderModal, {
						projectId,
						resources: resources.filter(
							(r) => r.actualVolume - r.orderedAmount > 0,
						),
					})
				}
			>
				Новый заказ
			</CreateButton>
		</Can>
	);
}
