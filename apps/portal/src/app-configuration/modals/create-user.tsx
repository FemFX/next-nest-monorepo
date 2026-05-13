import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { UserEntity } from '@manage-easy/sdk/types';

import { CreateUserForm } from '@/app-configuration/forms/create-user-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateUserModal = NiceModal.create<{
	onSuccess?: (data?: UserEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Новый пользователь">
			<CreateUserForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
