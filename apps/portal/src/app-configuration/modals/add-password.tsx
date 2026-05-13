import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { AddPasswordForm } from '../forms/add-password-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const AddPasswordDialog = NiceModal.create<{
	userId: number;
}>(({ userId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Смена пароля">
			<AddPasswordForm userId={userId} onSuccess={modal.hide} />
		</BaseDialogWrapper>
	);
});
