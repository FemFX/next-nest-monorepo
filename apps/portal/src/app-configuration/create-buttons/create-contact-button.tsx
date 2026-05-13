'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { ContactEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateContactModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-contact').then(
		(e) => e.CreateContactModal,
	),
);

export function CreateContactButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: ContactEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="Contact">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() => NiceModal.show(CreateContactModal, { onSuccess })}
			>
				Новый контакт
			</CreateButton>
		</Can>
	);
}
