import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';

import type {
	FinancialArticleEntity,
	TransactionType,
} from '@manage-easy/sdk/types';

import { useGetFinancialArticlesOptions } from '@manage-easy/sdk/hooks/financialArticles';
import { CreateTransactionCategoryButton } from '../create-buttons/create-transaction-category-button';
import { BaseFormSelect } from './_base-form-select';

export function TransactionCategorySelect<T extends FieldValues = FieldValues>({
	type,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	type?: TransactionType;
	onSuccess?: (data?: FinancialArticleEntity) => void;
}) {
	const { data, isLoading } = useGetFinancialArticlesOptions({
		type,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateTransactionCategoryButton
						size="s"
						onSuccess={onSuccess}
						isFlat
					/>
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите категорию"
			{...props}
		/>
	);
}
