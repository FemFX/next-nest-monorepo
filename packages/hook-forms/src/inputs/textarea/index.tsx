import {
	TextArea as _TextArea,
	type TextAreaProps as _TextAreaProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type TextAreaProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_TextAreaProps,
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
		>;

export function TextArea<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: TextAreaProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_TextArea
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
				field.onChange(value);
				onUpdate?.(value);
			}}
			{...props}
		/>
	);
}
