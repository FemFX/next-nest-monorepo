import {
	NumberInput as _NumberInput,
	type NumberInputProps as _NumberInputProps,
} from '@manage-easy/ui';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type NumberInputProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_NumberInputProps,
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
			| 'onUpdate'
		> & {
			onUpdate?: (value: number) => void;
		};

export function NumberInput<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: NumberInputProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_NumberInput
			controlRef={field.ref}
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			id={id}
			name={field.name}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
			value={
				field.value === undefined || field.value === null || field.value === ''
					? ''
					: Number(field.value)
			}
			onBlur={field.onBlur}
			onChange={(value) => {
				const newValue =
					value === '' || value === undefined || value === null
						? undefined
						: Math.min(Number(value), props.max ?? Number(value));

				field.onChange(newValue);
				onUpdate?.(newValue as unknown as number);
			}}
			{...props}
		/>
	);
}
