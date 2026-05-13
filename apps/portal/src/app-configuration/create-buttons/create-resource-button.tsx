'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { ResourceEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateResourceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-resource').then(
		(e) => e.CreateResourceModal,
	),
);

export function CreateResourceButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: ResourceEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="Resource">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() => NiceModal.show(CreateResourceModal, { onSuccess })}
			>
				Новый ресурс
			</CreateButton>
		</Can>
	);
}
