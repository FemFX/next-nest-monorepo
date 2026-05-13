import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { PatternTextInput, type PatternTextInputProps } from '@manage-easy/ui';
import { useFormFieldId } from '../../field/provider';

export type SnilsTextInput<T extends FieldValues = FieldValues> =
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
			prepareValue?: (value: string) => string;
		};

export const SnilsTextInput = <T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	prepareValue,
	...props
}: SnilsTextInput<T>) => {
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
			format="###########"
			{...props}
			placeholder="Введите СНИЛС"
		/>
	);
};
