import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetUnitMeasuresOptions } from '@manage-easy/sdk/hooks/unitMeasures';

export function UnitMeasureSelect<T extends FieldValues = FieldValues>(
	props: Omit<SelectProps<T>, 'options'>,
) {
	const { data, isLoading } = useGetUnitMeasuresOptions();

	return (
		<Select filterable loading={isLoading} options={data ?? []} {...props} />
	);
}
