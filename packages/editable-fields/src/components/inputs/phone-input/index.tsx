'use client';

import type { FieldValues, Path } from '../../../types';

import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';
import { useEditableFieldInput } from '../../../hooks';

export function PhoneEditableField<T extends FieldValues>({
	path,
	allowEmptyFormatting,

	...props
}: { path: Path<T> } & Omit<
	PatternTextInputProps,
	'value' | 'onUpdate' | 'format'
>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<PatternTextInput
			name={path}
			className="w-full"
			size="l"
			value={value}
			onValueChange={(value) =>
				handleChange(
					// @ts-ignore
					value.formattedValue === '+7 (___) ___-__-__'
						? undefined
						: value.formattedValue,
				)
			}
			{...props}
			format="+7 (###) ###-##-##"
			allowEmptyFormatting={allowEmptyFormatting ?? true}
			mask="_"
		/>
	);
}
