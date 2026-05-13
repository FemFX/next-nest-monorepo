import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useUnlinkOAuthAccount } from '@manage-easy/sdk/hooks/oauthAccounts';
import {
	type OAuthAccountEntity,
	OAuthProvider,
	PathOAuthProvider,
} from '@manage-easy/sdk/types';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

const oAuthProviderToPath: Record<OAuthProvider, PathOAuthProvider> = {
	[OAuthProvider.Yandex]: PathOAuthProvider.yandex,
};

export const UnlinkAccountDialog = NiceModal.create<{
	account: OAuthAccountEntity;
}>(({ account }) => {
	const modal = useModal();

	const { mutateAsync: unlink, isPending } = useUnlinkOAuthAccount({
		mutation: {
			onSuccess: modal.hide,
		},
	});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите отвязать аккаунт?"
			onSuccess={() =>
				unlink({
					providerId: oAuthProviderToPath[account.providerId],
					providerUserId: account.providerUserId,
				})
			}
			isLoading={isPending}
		/>
	);
});
