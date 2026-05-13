'use client';

import type { FieldValues, Path } from '../../../types';

import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';
import { useEditableFieldInput } from '../../../hooks';

export function PatternTextInputEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<PatternTextInputProps, 'value'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<PatternTextInput
			name={path}
			className="w-full"
			size="l"
			value={value ?? ''}
			// @ts-ignore
			onUpdate={handleChange}
			{...props}
		/>
	);
}
