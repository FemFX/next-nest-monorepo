import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';

import { BankAccountSelect } from '@/app-configuration/form-controls/bank-account';
import { FinancialAccountEntity } from '@manage-easy/sdk/types';

export function BankAccountEditableField<T extends FieldValues>({
	path,
	multiple,
	onSuccess,
	...props
}: {
	path: Path<T>;
	onSuccess?: (data?: FinancialAccountEntity) => void;
} & Omit<SelectProps, 'options' | 'value' | 'onUpdate'>) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<BankAccountSelect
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
