import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetCounterpartyOptions } from '@manage-easy/sdk/hooks/counterparties';
import type { CounterpartyCategory } from '@manage-easy/sdk/types';
import type { CounterpartyEntity } from '@manage-easy/sdk/types';

import { CreateCounterpartyButton } from '../create-buttons/create-counterparty-button';
import { BaseFormSelect } from './_base-form-select';

export function CounterpartySelect<T extends FieldValues = FieldValues>({
	resourceId,
	workId,
	categories,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	resourceId?: number;
	workId?: number;
	categories?: CounterpartyCategory[];
	onSuccess?: (data?: CounterpartyEntity) => void;
}) {
	const { data, isLoading } = useGetCounterpartyOptions({
		excludeWithResourceId: resourceId,
		excludeWithWorkId: workId,
		categories,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<div className="p-[4px] pt-0">
						<CreateCounterpartyButton
							categories={categories}
							onSuccess={onSuccess}
							size="s"
							width="max"
						/>
					</div>
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите контрагента"
			{...props}
		/>
	);
}
