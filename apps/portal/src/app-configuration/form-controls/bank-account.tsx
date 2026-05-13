import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetFinancialAccountsOptions } from '@manage-easy/sdk/hooks/financialAccounts';
import { FinancialAccountEntity } from '@manage-easy/sdk/types';
import { CreateFinanceAccountButton } from '../create-buttons/create-finance-account-button';

export function BankAccountSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate'> & {
	value: number | null;
	onUpdate: (value: number | null) => void;
	onSuccess?: (data?: FinancialAccountEntity) => void;
}) {
	const { data, isLoading } = useGetFinancialAccountsOptions();

	return (
		<Select
			filterable
			loading={isLoading}
			options={data}
			{...props}
			value={
				props.value === null || !props.value ? [] : [props.value.toString()]
			}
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
			onUpdate={(values) => {
				props.onUpdate(values[0] ? Number(values[0]) : null);
			}}
		/>
	);
}
