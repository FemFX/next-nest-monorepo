import {
	Radio as _Radio,
	type RadioProps as _RadioProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type RadioProps<T extends FieldValues> = UseControllerProps<T> &
	Omit<
		_RadioProps,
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

export const Radio = <T extends FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	...props
}: RadioProps<T>) => {
	const { field } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_Radio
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
};
