'use client';

import { NumberInput, type NumberInputProps } from '@manage-easy/ui';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function NumberInputEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<NumberInputProps, 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<NumberInput
			name={path}
			className="w-full"
			size="l"
			defaultValue={value}
			// @ts-expect-error
			onUpdate={(e) => handleChange(Number(e))}
			{...props}
		/>
	);
}
