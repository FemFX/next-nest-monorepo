'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { ServiceEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateServiceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-service').then(
		(e) => e.CreateServiceModal,
	),
);

export function CreateServiceButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data: ServiceEntity) => void;
	size?: ButtonSize;
}) {
	return (
		// <Can I="create" a="TaskLabel">
		// </Can>
		<CreateButton
			size={size ?? 'l'}
			view={isFlat ? 'flat-action' : 'action'}
			onClick={() => NiceModal.show(CreateServiceModal, { onSuccess })}
		>
			Новый сервис
		</CreateButton>
	);
}
