'use client';

import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function SelectEditableField<T extends FieldValues>({
	path,
	multiple,
	numberValue,
	...props
}: { path: Path<T>; numberValue?: boolean } & Omit<
	SelectProps,
	'value' | 'onUpdate'
>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<Select
			name={path}
			className="w-full"
			size="l"
			multiple={multiple}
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
						numberValue ? values.map((value) => Number(value)) : values,
					);
				} else {
					if (values.length === 0) {
						// @ts-expect-error
						handleChange(null);
					}

					const value = values[0] ?? null;
					// @ts-expect-error
					handleChange(numberValue ? (value ? Number(value) : null) : value);
				}
			}}
			{...props}
		/>
	);
}
