import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetFinancialAccountsOptions } from '@manage-easy/sdk/hooks/financialAccounts';
import type {
	FinancialAccountEntity,
	FinancialAccountType,
} from '@manage-easy/sdk/types';

import { CreateFinanceAccountButton } from '../create-buttons/create-finance-account-button';
import { BaseFormSelect } from './_base-form-select';

export function BankAccountSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	options,
	types,
	readOnly,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	options?: number[];
	types?: FinancialAccountType[];
	onSuccess?: (data?: FinancialAccountEntity) => void;
	readOnly?: boolean;
}) {
	const { data, isLoading } = useGetFinancialAccountsOptions({
		types,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<div className="p-[4px] pt-0">
						<CreateFinanceAccountButton
							size="s"
							onSuccess={onSuccess}
							width="max"
						/>
					</div>
				</>
			)}
			loading={isLoading}
			options={
				(options && options.length > 0
					? data?.filter((item) => options.includes(Number(item.value)))
					: data) ?? []
			}
			placeholder="Выберите счет"
			readOnly={readOnly}
			{...props}
		/>
	);
}
