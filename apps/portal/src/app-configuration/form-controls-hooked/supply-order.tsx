import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import type { SupplyOrderEntity } from '@manage-easy/sdk/types';

import { useGetSupplyOrdersOptions } from '@manage-easy/sdk/hooks/supplyOrders';
import { BaseFormSelect } from './_base-form-select';

export function SupplyOrderSelect<T extends FieldValues = FieldValues>({
	projectId,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId?: number;
	onSuccess?: (data?: SupplyOrderEntity) => void;
}) {
	const { data, isLoading } = useGetSupplyOrdersOptions({
		projectId,
	});

	return (
		<BaseFormSelect
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите заказ"
			{...props}
		/>
	);
}
