import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';

import { ArchitecturalProjectSelect } from '../form-controls/architectural-project';

export function ArchitecturalProjectEditableField<T extends FieldValues>({
	path,
	multiple,
	unassociatedWithProjectOnly,
	...props
}: { path: Path<T> } & Omit<SelectProps, 'options' | 'value' | 'onUpdate'> & {
		unassociatedWithProjectOnly?: boolean;
	}) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<ArchitecturalProjectSelect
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
				handleChange(
					// @ts-expect-error
					Number(values),
				);
			}}
			{...props}
		/>
	);
}
