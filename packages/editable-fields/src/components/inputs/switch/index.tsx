'use client';

import { Switch, type SwitchProps } from '@gravity-ui/uikit';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function SwitchEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<SwitchProps, 'checked' | 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<Switch
			name={path}
			className="w-full"
			size="l"
			checked={value}
			// @ts-expect-error
			onUpdate={handleChange}
			{...props}
		/>
	);
}
