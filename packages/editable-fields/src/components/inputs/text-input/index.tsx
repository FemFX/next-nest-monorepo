'use client';

import { TextInput, type TextInputProps } from '@gravity-ui/uikit';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function TextInputEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<TextInputProps, 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<TextInput
			name={path}
			className="w-full"
			size="l"
			value={value ?? ''}
			// @ts-expect-error
			onUpdate={handleChange}
			{...props}
		/>
	);
}
