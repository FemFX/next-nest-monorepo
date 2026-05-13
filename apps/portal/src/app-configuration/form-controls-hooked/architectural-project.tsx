import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetArchitecturalProjectOptions } from '@manage-easy/sdk/hooks/architecturalProjects';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

import { CreateArchitecturalProjectButton } from '../create-buttons/create-architectural-project-button';
import { BaseFormSelect } from './_base-form-select';

export function ArchitecturalProjectSelect<
	T extends FieldValues = FieldValues,
>({
	onSuccess,
	excludeIds,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	onSuccess?: (data?: ArchitecturalProjectEntity) => void;
	excludeIds?: number[];
}) {
	const { data, isLoading } = useGetArchitecturalProjectOptions({
		excludeIds:
			excludeIds && excludeIds.length > 0 ? excludeIds.map(String) : undefined,
		// excludeIds:
		// 	excludeIds && excludeIds.length > 0 ? excludeIds.join(',') : undefined,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateArchitecturalProjectButton
						size="s"
						onSuccess={onSuccess}
						isFlat
					/>
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите арх. проект"
			{...props}
		/>
	);
}
