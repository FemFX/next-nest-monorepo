'use client';

import { TextArea, type TextAreaProps } from '@gravity-ui/uikit';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function TextAreaEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<TextAreaProps, 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<TextArea
			name={path}
			className="w-full"
			size="l"
			minRows={3}
			value={value ?? ''}
			// @ts-expect-error
			onUpdate={handleChange}
			{...props}
		/>
	);
}
