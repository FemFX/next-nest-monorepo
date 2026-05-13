import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import type { TaskLabelEntity } from '@manage-easy/sdk/types';

import { useGetTaskLabels } from '@manage-easy/sdk/hooks/taskLabels';
import { CreateTaskLabelButton } from '../create-buttons/create-task-label-button';
import { BaseFormSelect } from './_base-form-select';

export function LabelSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	stageId?: number;
	onSuccess?: (data?: TaskLabelEntity) => void;
}) {
	const { data, isLoading } = useGetTaskLabels();

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateTaskLabelButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={
				data?.map((item) => ({
					label: item.title,
					value: item.id,
				})) ?? []
			}
			placeholder="Выберите метку"
			{...props}
		/>
	);
}
