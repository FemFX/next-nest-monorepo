import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type {
	FinancialArticleEntity,
	TransactionCategory,
	TransactionType,
} from '@manage-easy/sdk/types';

import { CreateFinancialArticleForm } from '@/app-configuration/forms/create-transaction-category-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateTransactionCategoryModal = NiceModal.create<{
	onSuccess?: (data?: FinancialArticleEntity) => void;
	type?: TransactionType;
	category?: TransactionCategory;
}>(({ onSuccess, type, category }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Новая категория для финансовых операций">
			<CreateFinancialArticleForm
				category={category}
				type={type}
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
