import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetFinancialArticlesOptions } from '@manage-easy/sdk/hooks/financialArticles';
import type { TransactionType } from '@manage-easy/sdk/types';

export function TransactionCategorySelect<T extends FieldValues = FieldValues>({
	type,
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate'> & {
	value: number | null;
	onUpdate: (value: number | null) => void;
	type?: TransactionType;
}) {
	const { data, isLoading } = useGetFinancialArticlesOptions({ type });

	return (
		<Select
			filterable
			loading={isLoading}
			options={data ?? []}
			{...props}
			value={
				props.value === null || !props.value ? [] : [props.value.toString()]
			}
			onUpdate={(values) => {
				props.onUpdate(values[0] ? Number(values[0]) : null);
			}}
		/>
	);
}
