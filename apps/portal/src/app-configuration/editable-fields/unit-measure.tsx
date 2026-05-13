import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';

import { UnitMeasureSelect } from '@/app-configuration/form-controls/unit-measure';

export function UnitMeasureEditableField<T extends FieldValues>({
	path,
	multiple,
	...props
}: { path: Path<T> } & Omit<SelectProps, 'options' | 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<UnitMeasureSelect
			name={path}
			className="w-full"
			size="l"
			value={
				multiple
					? // @ts-ignore
						value.map((e) => e.toString())
					: value === null || !value
						? []
						: [value.toString()]
			}
			onUpdate={(values) => {
				if (multiple) {
					handleChange(
						// @ts-expect-error
						values.map((value) => Number(value)),
					);
				} else {
					if (values.length === 0) {
						// @ts-expect-error
						handleChange(null);
					}

					const value = values[0] ?? null;
					// @ts-expect-error
					handleChange(value ? Number(value) : null);
				}
			}}
			{...props}
		/>
	);
}
