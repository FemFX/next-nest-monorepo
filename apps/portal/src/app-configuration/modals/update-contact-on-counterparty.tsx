import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { UpdateContactOnCounterpartyDto } from '@manage-easy/sdk/types';
import { UpdateContactOnCounterpartyForm } from '../forms/update-contact-on-counterparty';

export const UpdateContactOnCounterpartyModal = NiceModal.create<{
	counterpartyId: number;
	contactId: number;
	initial: UpdateContactOnCounterpartyDto;
}>(({ counterpartyId, contactId, initial }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="s" title="Редактировать контакт">
			<UpdateContactOnCounterpartyForm
				contactId={contactId}
				initial={initial}
				counterpartyId={counterpartyId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
