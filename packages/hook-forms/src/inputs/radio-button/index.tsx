import {
	SegmentedRadioGroup as _RadioButton,
	type SegmentedRadioGroupProps as _RadioButtonProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

export type RadioButtonProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_RadioButtonProps,
		| 'value'
		| 'defaultValue'
		| 'checked'
		| 'name'
		| 'onBlur'
		| 'onChange'
		| 'disabled'
		| 'controlRef'
		| 'id'
	>;

export function RadioButton<T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: RadioButtonProps<T>) {
	const { field } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});

	return (
		<_RadioButton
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
