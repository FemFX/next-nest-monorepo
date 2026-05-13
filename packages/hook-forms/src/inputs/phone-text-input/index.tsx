import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';
import { useFormFieldId } from '../../field/provider';

export type PhoneTextInput<T extends FieldValues = FieldValues> =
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
			prepareValue?: (value: string) => string | null;
		};

export const PhoneTextInput = <T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	prepareValue = (value) => {
		return value === '+7 (___) ___-__-__' ? null : value;
	},
	...props
}: PhoneTextInput<T>) => {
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
				field.onChange(
					prepareValue
						? prepareValue(value.formattedValue)
						: value.formattedValue,
				);
				onUpdate?.(value.formattedValue);
			}}
			format="+7 (###) ###-##-##"
			{...props}
			placeholder="Введите телефон"
			allowEmptyFormatting
			mask="_"
		/>
	);
};
