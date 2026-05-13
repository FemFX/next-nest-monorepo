import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { ChangePasswordForm } from '../forms/change-password-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const ChangePasswordDialog = NiceModal.create<{
	userId: number;
}>(({ userId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Смена пароля">
			<ChangePasswordForm userId={userId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
