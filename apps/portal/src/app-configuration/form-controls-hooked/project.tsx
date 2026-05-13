import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetProjectOptions } from '@manage-easy/sdk/hooks/projects';
import type { ProjectEntity } from '@manage-easy/sdk/types';

import { CreateProjectButton } from '../create-buttons/create-project-button';
import { BaseFormSelect } from './_base-form-select';

export function ProjectSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	onSuccess?: (data?: ProjectEntity) => void;
}) {
	const { data, isLoading } = useGetProjectOptions();

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateProjectButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите проект"
			{...props}
		/>
	);
}
