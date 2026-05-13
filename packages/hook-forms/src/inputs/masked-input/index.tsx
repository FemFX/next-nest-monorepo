import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';
import { useFormFieldId } from '../../field/provider';

export type MaskedInputProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			PatternTextInputProps,
			| 'format'
			| 'value'
			| 'defaultValue'
			| 'type'
			| 'name'
			| 'onChange'
			| 'onBlur'
			| 'disabled'
			| 'controlRef'
			| 'errorMessage'
			| 'validationState'
			| 'onValueChange'
			| 'id'
		> & {
			mask: string;
			format?: (value: string) => string;
			type?: 'text' | 'tel' | 'password';
		};

export function MaskedInput<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	format,
	mask,
	...props
}: MaskedInputProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<PatternTextInput
			format={mask}
			controlRef={field.ref}
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			id={id}
			name={field.name}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
			value={field.value ?? ''}
			onBlur={field.onBlur}
			onValueChange={(value) => {
				let res = value.value;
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
