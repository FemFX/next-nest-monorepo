import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';
import type { CounterpartyCategory } from '@manage-easy/sdk/types';

import { CounterpartySelect } from '@/app-configuration/form-controls/counterparty';

export function CounterpartyEditableField<T extends FieldValues>({
	path,
	multiple,
	categories,
	...props
}: { path: Path<T> } & Omit<SelectProps, 'options' | 'value' | 'onUpdate'> & {
		categories?: CounterpartyCategory[];
	}) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	// @ts-ignore
	return (
		<CounterpartySelect
			categories={categories ?? []}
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
