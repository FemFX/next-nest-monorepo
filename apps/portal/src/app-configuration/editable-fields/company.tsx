import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';

import { CompanySelect } from '@/app-configuration/form-controls/company';
import { CompanyLegalEntity } from '@manage-easy/sdk/types';

export function CompanyEditableField<T extends FieldValues>({
	path,
	multiple,
	onSuccess,
	...props
}: {
	path: Path<T>;
	onSuccess?: (data?: CompanyLegalEntity) => void;
} & Omit<SelectProps, 'options' | 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<CompanySelect
			name={path}
			className="w-full"
			size="l"
			value={
				multiple
					? // @ts-ignore
						value.map((e) => e.toString())
					: value === null || !value
						? []
						: [value.toString()]
			}
			onUpdate={(values) => {
				handleChange(
					// @ts-expect-error
					Number(values),
				);
			}}
			onSuccess={onSuccess}
			{...props}
		/>
	);
}
