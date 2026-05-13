import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ContactEntity } from '@manage-easy/sdk/types';

import { CreateContactForm } from '@/app-configuration/forms/create-contact-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateContactModal = NiceModal.create<{
	onSuccess?: (data?: ContactEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новый контакт">
			<CreateContactForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
