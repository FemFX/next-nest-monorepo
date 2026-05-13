import type { FieldValues } from '@manage-easy/editable-fields';
import type { SelectProps } from '@manage-easy/hook-forms';
import { useGetResourcesOptions } from '@manage-easy/sdk/hooks/resources';
import type { ResourceEntity } from '@manage-easy/sdk/types';

import { CreateResourceButton } from '../create-buttons/create-resource-button';
import { BaseFormSelect } from './_base-form-select';

export function ResourceSelect<T extends FieldValues = FieldValues>({
	workId,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	workId?: number;
	onSuccess?: (data?: ResourceEntity) => void;
}) {
	const { data, isLoading } = useGetResourcesOptions({
		excludeWithWorkId: workId,
	});

	return (
		<BaseFormSelect
			renderPopup={({ renderList, renderFilter }) => (
				<>
					{renderFilter()}
					{renderList()}
					<CreateResourceButton size="m" onSuccess={onSuccess} isFlat />
				</>
			)}
			loading={isLoading}
			options={data ?? []}
			placeholder="Выберите ресурс"
			{...props}
		/>
	);
}
