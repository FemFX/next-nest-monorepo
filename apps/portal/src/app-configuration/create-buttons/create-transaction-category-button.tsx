'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type {
	FinancialArticleEntity,
	TransactionCategory,
	TransactionType,
} from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateTransactionCategoryModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-transaction-category').then(
		(e) => e.CreateTransactionCategoryModal,
	),
);

export function CreateTransactionCategoryButton({
	isFlat,
	onSuccess,
	size,
	type,
	hideText,
	category,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: FinancialArticleEntity) => void;
	size?: ButtonSize;
	type?: TransactionType;
	hideText?: boolean;
	category?: TransactionCategory;
}) {
	return (
		<Can I="create" a="FinancialArticle">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() =>
					NiceModal.show(CreateTransactionCategoryModal, {
						onSuccess,
						type,
						category,
					})
				}
			>
				{!hideText && 'Новая категория'}
			</CreateButton>
		</Can>
	);
}
