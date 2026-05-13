'use client';

import {
	RangeDatePicker,
	type RangeDatePickerProps,
} from '@gravity-ui/date-components';
import { type DateTime, dateTime } from '@gravity-ui/date-utils';
import type { FieldValues, Path } from '../../../types';

import { useEditableFieldInput } from '../../../hooks';

export function RangeDatePickerEditableField<T extends FieldValues>({
	pathFrom,
	pathTo,
	...props
}: {
	pathFrom: Path<T>;
	pathTo: Path<T>;
} & Omit<RangeDatePickerProps, 'value' | 'onUpdate'>) {
	const { value: fromValue, handleChange: handleFromChange } =
		useEditableFieldInput<T>(pathFrom);
	const { value: toValue, handleChange: handleToChange } =
		useEditableFieldInput<T>(pathTo);

	const startDate: DateTime | undefined = fromValue
		? dateTime({ input: fromValue })
		: undefined;
	const endDate: DateTime | undefined = toValue
		? dateTime({ input: toValue })
		: undefined;

	return (
		<RangeDatePicker
			className="w-full"
			size="l"
			value={{
				start: startDate as DateTime,
				end: endDate as DateTime,
			}}
			onUpdate={(e) => {
				// @ts-expect-error
				handleFromChange(e?.start?.toDate() ?? null);
				// @ts-expect-error
				handleToChange(e?.end?.toDate() ?? null);
			}}
			{...props}
		/>
	);
}
