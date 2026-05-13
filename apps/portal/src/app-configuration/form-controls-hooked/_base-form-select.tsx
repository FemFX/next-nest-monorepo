import type { FieldValues } from '@manage-easy/editable-fields';
import { Select, type SelectProps } from '@manage-easy/hook-forms';

export function BaseFormSelect<T extends FieldValues = FieldValues>({
	numberValue = true,
	filterable = true,
	readOnly,
	...props
}: SelectProps<T> & {
	readOnly?: boolean;
}) {
	return (
		<Select
			placeholder="Выберите"
			readOnly={readOnly}
			{...props}
			filterable={filterable}
			numberValue={numberValue}
		/>
	);
}
