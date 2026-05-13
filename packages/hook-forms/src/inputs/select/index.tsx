import {
	Select as _Select,
	type SelectProps as _SelectProps,
} from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from 'react-hook-form';

import { useFormFieldId } from '../../field/provider';

export type SelectProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> &
		Omit<
			_SelectProps,
			| 'value'
			| 'defaultValue'
			| 'name'
			| 'onChange'
			| 'onBlur'
			| 'disabled'
			| 'controlRef'
			| 'errorMessage'
			| 'validationState'
			| 'onUpdate'
			| 'options'
			| 'id'
		> & {
			numberValue?: boolean;
			onUpdate?: (value: string | null) => void;
			options: NonNullable<_SelectProps['options']>;
		};

export function Select<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	onUpdate,
	numberValue,
	options,
	multiple,
	readOnly,
	...props
}: SelectProps<T> & {
	readOnly?: boolean;
}) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});
	const { id } = useFormFieldId();

	return (
		<_Select
			disabled={field.disabled}
			errorMessage={fieldState.error?.message}
			filterable={options.length > 5}
			id={id}
			multiple={multiple}
			name={field.name}
			options={options}
			size="l"
			validationState={fieldState.error ? 'invalid' : undefined}
			width="max"
			value={
				multiple
					? // @ts-ignore
						field.value.map((e) => e.toString())
					: field.value === null || !field.value
						? []
						: [field.value.toString()]
			}
			onBlur={field.onBlur}
			open={readOnly ? false : undefined}
			onUpdate={(values) => {
				if (!readOnly) {
					if (multiple) {
						field.onChange(
							numberValue ? values.map((value) => Number(value)) : values,
						);
						// @ts-ignore
						onUpdate?.(values);
					} else {
						if (values.length === 0) {
							field.onChange(null);
							onUpdate?.(null);
						}

						const value = values[0] ?? null;
						field.onChange(
							numberValue ? (value ? Number(value) : null) : value,
						);
						onUpdate?.(value);
					}
				}
			}}
			{...props}
		/>
	);
}
