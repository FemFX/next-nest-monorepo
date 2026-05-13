'use client';

import { PasswordInput, type PasswordInputProps } from '@gravity-ui/uikit';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function PasswordInputEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<PasswordInputProps, 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<PasswordInput
			name={path}
			className="w-full"
			size="l"
			value={value}
			// @ts-expect-error
			onUpdate={handleChange}
			{...props}
		/>
	);
}
