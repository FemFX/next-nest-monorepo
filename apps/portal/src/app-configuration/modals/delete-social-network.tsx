import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeleteContactSocialNetwork } from '@manage-easy/sdk/hooks/contactSocialNetworks';

export const DeleteSocialNetworkDialog = NiceModal.create<{
	socialNetworkId: number;
}>(({ socialNetworkId }) => {
	const modal = useModal();

	const { mutateAsync: deleteSocialNetwork, isPending } =
		useDeleteContactSocialNetwork({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить соц. сеть?"
			onSuccess={() => deleteSocialNetwork({ id: socialNetworkId })}
			isLoading={isPending}
		/>
	);
});
