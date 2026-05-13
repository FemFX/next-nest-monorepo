'use client';

import { DatePicker, type DatePickerProps } from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function DatePickerEditableField<T extends FieldValues>({
	path,
	...props
}: { path: Path<T> } & Omit<DatePickerProps, 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<DatePicker
			name={path}
			className="w-full"
			size="l"
			value={value ? dateTime({ input: value }) : null}
			// @ts-expect-error
			onUpdate={(value) => handleChange(value?.toDate() ?? null)}
			{...props}
		/>
	);
}
