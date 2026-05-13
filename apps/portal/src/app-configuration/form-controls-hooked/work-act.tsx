import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import type { FinancialAccountEntity } from '@manage-easy/sdk/types';

import { useGetWorkActsOptions } from '@manage-easy/sdk/hooks/workActs';
import { BaseFormSelect } from './_base-form-select';

export function WorkActSelect<T extends FieldValues = FieldValues>({
	projectId,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId?: number;
	onSuccess?: (data?: FinancialAccountEntity) => void;
}) {
	const { data, isLoading } = useGetWorkActsOptions({ projectId });

	return (
		<BaseFormSelect
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите акт"
			{...props}
		/>
	);
}
