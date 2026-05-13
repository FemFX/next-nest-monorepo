import {
	RadioGroup as _RadioGroup,
	type RadioGroupProps as _RadioGroupProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

export type RadioGroupProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_RadioGroupProps,
		| 'value'
		| 'defaultValue'
		| 'checked'
		| 'name'
		| 'onBlur'
		| 'onChange'
		| 'disabled'
		| 'controlRef'
	>;

export function RadioGroup<T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: RadioGroupProps<T>) {
	const { field } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});

	return (
		<_RadioGroup
			disabled={field.disabled}
			name={field.name}
			size="l"
			value={field.value}
			onBlur={field.onBlur}
			onUpdate={(value) => {
				field.onChange(value);
				onUpdate?.(value);
			}}
			{...props}
		/>
	);
}
