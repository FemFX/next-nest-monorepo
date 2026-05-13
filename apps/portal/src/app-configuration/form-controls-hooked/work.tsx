import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetWorksOptions } from '@manage-easy/sdk/hooks/works';
import type { WorkEntity } from '@manage-easy/sdk/types';

import { CreateWorkButton } from '../create-buttons/create-work-button';
import { BaseFormSelect } from './_base-form-select';

export function WorkSelect<T extends FieldValues = FieldValues>({
	stageId,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	stageId?: number;
	onSuccess?: (data?: WorkEntity) => void;
}) {
	const { data, isLoading } = useGetWorksOptions({
		excludeWithStageId: stageId,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderFilter, renderList }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateWorkButton size="s" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите работу"
			{...props}
		/>
	);
}
