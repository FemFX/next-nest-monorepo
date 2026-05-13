import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';
import { useDeletePassword } from '@manage-easy/sdk/hooks/users';

export const DeletePasswordDialog = NiceModal.create<{ userId: number }>(
	({ userId }) => {
		const modal = useModal();

		const { mutateAsync: deletePassword, isPending } = useDeletePassword({
			mutation: {
				onSuccess: () => modal.hide(),
			},
		});

		return (
			<BaseConfirmDialog
				message="Вы действительно хотите удалить пароль?"
				onSuccess={() => deletePassword({ id: userId })}
				isLoading={isPending}
			/>
		);
	},
);
