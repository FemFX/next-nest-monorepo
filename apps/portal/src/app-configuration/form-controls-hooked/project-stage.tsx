import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';

import { useGetProjectStageOptions } from '@manage-easy/sdk/hooks/projectsStages';
import { BaseFormSelect } from './_base-form-select';

export function ProjectStageSelect<T extends FieldValues = FieldValues>({
	projectId,
	...props
}: Omit<SelectProps<T>, 'options'> & { projectId?: number }) {
	const { data, isLoading } = useGetProjectStageOptions({
		projectId,
	});

	return (
		<BaseFormSelect
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите этап"
			{...props}
		/>
	);
}
