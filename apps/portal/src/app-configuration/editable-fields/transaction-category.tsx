import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';
import type { TransactionType } from '@manage-easy/sdk/types';

import { TransactionCategorySelect } from '@/app-configuration/form-controls/transaction-category';

export function TransactionCategoryEditableField<T extends FieldValues>({
	path,
	type,
	multiple,
	...props
}: { path: Path<T>; type?: TransactionType } & Omit<
	SelectProps,
	'options' | 'value' | 'onUpdate'
>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<TransactionCategorySelect
			type={type}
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
