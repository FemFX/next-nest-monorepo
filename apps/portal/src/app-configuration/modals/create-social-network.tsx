import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CreateSocialNetworkForm } from '../forms/create-social-network-form';

export const CreateSocialNetworkModal = NiceModal.create<{
	contactId: number;
}>(({ contactId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Добавить соц. сеть" size="m">
			<CreateSocialNetworkForm contactId={contactId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
