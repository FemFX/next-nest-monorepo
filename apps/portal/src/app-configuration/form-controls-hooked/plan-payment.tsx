import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';

import type {
	OptionsItemEntity,
	PlanPaymentEntity,
	PlanPaymentType,
} from '@manage-easy/sdk/types';

import { useGetPlanPaymentsOptions } from '@manage-easy/sdk/hooks/planPayments';
import { CreatePlanPaymentButton } from '../create-buttons/create-plan-payment-button';
import { BaseFormSelect } from './_base-form-select';

export function PlanPaymentSelect<T extends FieldValues = FieldValues>({
	type,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	type?: PlanPaymentType;
	onSuccess?: (data?: PlanPaymentEntity) => void;
}) {
	const { data, isLoading } = useGetPlanPaymentsOptions({
		type,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					{!!type && (
						<CreatePlanPaymentButton
							size="s"
							type={type}
							// TODO
							// onSuccess={onSuccess}
							// isFlat
						/>
					)}
				</>
			)}
			loading={isLoading}
			options={(data ?? []) as OptionsItemEntity[]}
			placeholder="Выберите плановый платеж"
			{...props}
		/>
	);
}
