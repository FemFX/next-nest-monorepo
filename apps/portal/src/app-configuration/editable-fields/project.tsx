import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';

import { ProjectSelect } from '@/app-configuration/form-controls/project';

export function ProjectEditableField<T extends FieldValues>({
	path,
	multiple,
	...props
}: { path: Path<T> } & Omit<SelectProps, 'options' | 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<ProjectSelect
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
