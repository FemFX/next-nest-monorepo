import {
	Checkbox as _Checkbox,
	type CheckboxProps as _CheckboxProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type CheckboxProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_CheckboxProps,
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

export function Checkbox<T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: CheckboxProps<T>) {
	const { field } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_Checkbox
			checked={field.value}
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
