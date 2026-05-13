import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

import { UpdateContactSocialNetworkDto } from '@manage-easy/sdk/types';
import { UpdateSocialNetworkForm } from '../forms/update-social-network-form';

export const UpdateSocialNetworkModal = NiceModal.create<{
	socialNetworkId: number;
	initial: UpdateContactSocialNetworkDto;
}>(({ socialNetworkId, initial }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Редактировать соц. сеть" size="m">
			<UpdateSocialNetworkForm
				initial={initial}
				socialNetworkId={socialNetworkId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
