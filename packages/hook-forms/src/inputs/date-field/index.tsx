import {
	DateField as _DateField,
	type DateFieldProps as _DateFieldProps,
} from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type DateFieldProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_DateFieldProps,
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
			onUpdate: (value: Date | null) => void;
		};

export function DateField<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: DateFieldProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_DateField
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
				onUpdate(date);
			}}
			{...props}
		/>
	);
}
