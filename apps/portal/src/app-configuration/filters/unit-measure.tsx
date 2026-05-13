import { CustomFilterProps, SelectFilter } from '@manage-easy/data-table';
import { useGetUnitMeasuresOptions } from '@manage-easy/sdk/hooks/unitMeasures';

export function UnitMeasureFilter({ model, onModelChange }: CustomFilterProps) {
	const { data: unitMeasures } = useGetUnitMeasuresOptions();

	return SelectFilter(
		'unitMeasure.id',
		'Ед. измерения',
		unitMeasures ?? [],
		true,
	)({ model, onModelChange } as CustomFilterProps);
}
