import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetProjectSpecificationLineOptions } from '@manage-easy/sdk/hooks/projectSpecificationLines';
import type { ContactEntity } from '@manage-easy/sdk/types';
import { BaseFormSelect } from './_base-form-select';

export function ProjectSpecificationLinesSelect<
	T extends FieldValues = FieldValues,
>({
	projectId,
	agreementId,
	onSuccess,
	excludeIDs,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId: number;
	agreementId?: number;
	excludeIDs?: number[];
	onSuccess?: (data?: ContactEntity) => void;
}) {
	const { data, isLoading } = useGetProjectSpecificationLineOptions({
		projectId,
		agreementId,
	});

	return (
		<BaseFormSelect
			loading={isLoading}
			options={
				data?.filter((item) => !excludeIDs?.includes(Number(item.value))) ?? []
			}
			placeholder="Выберите строку"
			{...props}
		/>
	);
}
