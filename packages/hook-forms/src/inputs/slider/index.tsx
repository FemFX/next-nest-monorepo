import {
	Slider as _Slider,
	type SliderProps as _SliderProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

export type SliderProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_SliderProps,
		| 'value'
		| 'defaultValue'
		| 'checked'
		| 'name'
		| 'onBlur'
		| 'onChange'
		| 'disabled'
		| 'controlRef'
		| 'errorMessage'
		| 'validationState'
	>;

export function Slider<T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: SliderProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});

	return (
		<_Slider
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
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
