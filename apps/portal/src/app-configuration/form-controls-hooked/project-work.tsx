import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetProjectWorkOptions } from '@manage-easy/sdk/hooks/projectsWorks';

import { BaseFormSelect } from './_base-form-select';

export function ProjectWorkSelect<T extends FieldValues = FieldValues>({
	projectId,
	stageId,
	...props
}: Omit<SelectProps<T>, 'options'> & { projectId?: number; stageId?: number }) {
	const { data, isLoading } = useGetProjectWorkOptions({
		projectId,
		stageId,
	});

	return (
		<BaseFormSelect
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите работу"
			{...props}
		/>
	);
}
