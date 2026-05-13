import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';

import { useGetProjectAgreementsOptions } from '@manage-easy/sdk/hooks/projectAgreements';
import { BaseFormSelect } from './_base-form-select';

export function ProjectAgreementSelect<T extends FieldValues = FieldValues>({
	projectId,
	...props
}: Omit<SelectProps<T>, 'options'> & { projectId?: number }) {
	const { data, isLoading } = useGetProjectAgreementsOptions({
		projectId,
	});

	return (
		<BaseFormSelect
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите доп. соглашение"
			{...props}
		/>
	);
}
