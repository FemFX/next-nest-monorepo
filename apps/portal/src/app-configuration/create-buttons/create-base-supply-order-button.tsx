'use client';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';

const CreateBaseSupplyOrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-base-resource-order').then(
		(e) => e.CreateBaseSupplyOrderModal,
	),
);

export function CreateBaseSupplyOrderButton({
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
					NiceModal.show(CreateBaseSupplyOrderModal, {
						projectId,
						resources,
					})
				}
			>
				Новый заказ
			</CreateButton>
		</Can>
	);
}
