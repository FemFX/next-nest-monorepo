import {
	DatePicker as _DatePicker,
	type DatePickerProps as _DatePickerProps,
} from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type DatePickerProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_DatePickerProps,
			| 'value'
			| 'defaultValue'
			| 'name'
			| 'onChange'
			| 'onBlur'
			| 'disabled'
			| 'controlRef'
			| 'errorMessage'
			| 'validationState'
			| 'onUpdate'
			| 'id'
		> & {
			onUpdate?: (value: Date | null) => void;
		};

export function DatePicker<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: DatePickerProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_DatePicker
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			id={id}
			name={field.name}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
			value={field.value ? dateTime({ input: field.value }) : null}
			onBlur={field.onBlur}
			onUpdate={(value) => {
				const date = value ? value.toDate() : null;

				field.onChange(date);
				onUpdate?.(date);
			}}
			{...props}
		/>
	);
}
