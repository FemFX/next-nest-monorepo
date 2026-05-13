'use client';

import { TextInput, type TextInputProps } from '@gravity-ui/uikit';
import { PatternFormat, type PatternFormatProps } from 'react-number-format';

export type PatternTextInputProps = TextInputProps &
	Omit<PatternFormatProps<TextInputProps>, 'onUpdate'>;

export function PatternTextInput({
	value,
	onUpdate,
	...props
}: PatternTextInputProps) {
	return (
		<PatternFormat
			value={value ?? ''}
			onValueChange={(value) => onUpdate?.(value.value)}
			customInput={TextInput}
			{...props}
		/>
	);
}
