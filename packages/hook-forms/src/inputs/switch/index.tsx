import {
	Switch as _Switch,
	type SwitchProps as _SwitchProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type SwitchProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_SwitchProps,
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

export function Switch<T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: SwitchProps<T>) {
	const { field } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_Switch
			checked={field.value ?? false}
			controlRef={field.ref}
			disabled={field.disabled}
			id={id}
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
