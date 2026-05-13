import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';

import type {
	OptionsItemEntity,
	PlanPaymentEntity,
} from '@manage-easy/sdk/types';

import { useGetPaymentStagesOptions } from '@manage-easy/sdk/hooks/paymentStages';
import { CreatePaymentStageButton } from '../create-buttons/create-payment-stage-button';
import { BaseFormSelect } from './_base-form-select';

export function PaymentStageSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	architecturalProjectId,
	projectId,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	onSuccess?: (data?: PlanPaymentEntity) => void;
	architecturalProjectId?: number;
	projectId?: number;
}) {
	const { data, isLoading } = useGetPaymentStagesOptions({
		architecturalProjectId,
		projectId,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreatePaymentStageButton
						size="s"
						// TODO
						// onSuccess={onSuccess}
						// isFlat
					/>
				</>
			)}
			loading={isLoading}
			options={(data ?? []) as OptionsItemEntity[]}
			placeholder="Выберите этап оплаты"
			{...props}
		/>
	);
}
