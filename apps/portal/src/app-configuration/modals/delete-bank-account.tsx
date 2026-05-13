import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteFinancialAccount } from '@manage-easy/sdk/hooks/financialAccounts';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteBankAccountDialog = NiceModal.create<{
	bankAccountId: number;
}>(({ bankAccountId }) => {
	const modal = useModal();

	const { mutateAsync: deleteBankAccount, isPending } =
		useDeleteFinancialAccount({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить финансовый счет?"
			onSuccess={() => deleteBankAccount({ id: bankAccountId })}
			isLoading={isPending}
		/>
	);
});
