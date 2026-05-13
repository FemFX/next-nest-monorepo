import {
	TextInput as _TextInput,
	type TextInputProps as _TextInputProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type TextInputProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_TextInputProps,
			| 'value'
			| 'defaultValue'
			| 'name'
			| 'onChange'
			| 'onBlur'
			| 'disabled'
			| 'controlRef'
			| 'errorMessage'
			| 'validationState'
			| 'id'
		> & {
			format?: (value: string) => string;
		};

export function TextInput<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	format,
	...props
}: TextInputProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_TextInput
			controlRef={field.ref}
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			id={id}
			name={field.name}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
			value={field.value ?? ''}
			onBlur={field.onBlur}
			onUpdate={(value) => {
				let res = value;
				if (typeof format !== 'undefined') {
					res = format(res);
				}
				field.onChange(res);
				onUpdate?.(res);
			}}
			{...props}
		/>
	);
}
