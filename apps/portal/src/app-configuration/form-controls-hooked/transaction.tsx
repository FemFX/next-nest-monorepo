import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetTransactionsOptions } from '@manage-easy/sdk/hooks/transactions';
import type {
	TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';

// import { CreateTransactionButton } from '../create-buttons/create-transaction-button';
import { BaseFormSelect } from './_base-form-select';

export function TransactionSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	undistributed,
	type,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	type?: TransactionType;
	undistributed?: boolean;
	onSuccess?: (data?: TransactionEntity) => void;
}) {
	const { data, isLoading } = useGetTransactionsOptions({
		undistributed,
		type,
	});
	return (
		<BaseFormSelect
			// renderFilter={() => {
			//   return <CreateTransactionButton type='' onSuccess={onSuccess} isFlat />;
			// }}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите операцию"
			{...props}
		/>
	);
}
