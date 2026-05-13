'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';

// import Can from '@/lib/casl/components/can';

const CreateContactOnCounterpartyModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-contact-on-counterparty').then(
		(e) => e.CreateContactOnCounterpartyModal,
	),
);

export function CreateContactOnCounterpartyButton({
	counterpartyId,
}: {
	counterpartyId: number;
}) {
	return (
		//TODO
		// <Can I="create" a="Contact">
		// </Can>
		<CreateButton
			onClick={() =>
				NiceModal.show(CreateContactOnCounterpartyModal, { counterpartyId })
			}
		>
			Добавить контакт
		</CreateButton>
	);
}
