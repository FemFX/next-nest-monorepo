import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { CreateContactOnCounterpartyForm } from '../forms/create-contact-on-counterparty-form';

export const CreateContactOnCounterpartyModal = NiceModal.create<{
	counterpartyId: number;
}>(({ counterpartyId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Новый контакт">
			<CreateContactOnCounterpartyForm
				counterpartyId={counterpartyId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
