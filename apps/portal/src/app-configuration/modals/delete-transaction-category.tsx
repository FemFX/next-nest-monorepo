import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useDeleteFinancialArticle } from '@manage-easy/sdk/hooks/financialArticles';

import { BaseConfirmDialog } from '@/app-configuration/modals/_base/base-confirm-dialog';

export const DeleteTransactionCategoryDialog = NiceModal.create<{
	transactionCategoryId: number;
}>(({ transactionCategoryId }) => {
	const modal = useModal();

	const { mutateAsync: deleteTransactionCategory, isPending } =
		useDeleteFinancialArticle({
			mutation: {
				onSuccess: modal.hide,
			},
		});

	return (
		<BaseConfirmDialog
			message="Вы действительно хотите удалить статью учета?"
			onSuccess={() => deleteTransactionCategory({ id: transactionCategoryId })}
			isLoading={isPending}
		/>
	);
});
