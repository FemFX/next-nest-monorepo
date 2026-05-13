import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetUnitMeasuresOptions } from '@manage-easy/sdk/hooks/unitMeasures';
import type { UnitMeasureEntity } from '@manage-easy/sdk/types';

import { CreateUnitMeasureButton } from '../create-buttons/create-unit-measure-button';
import { BaseFormSelect } from './_base-form-select';

export function UnitMeasureSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	onSuccess?: (data?: UnitMeasureEntity) => void;
}) {
	const { data, isLoading } = useGetUnitMeasuresOptions();

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateUnitMeasureButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите ед. измерения"
			{...props}
		/>
	);
}
