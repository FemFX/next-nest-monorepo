import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetArchitecturalProjectOptions } from '@manage-easy/sdk/hooks/architecturalProjects';
import { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';
import { CreateArchitecturalProjectButton } from '../create-buttons/create-architectural-project-button';

export function ArchitecturalProjectSelect<
	T extends FieldValues = FieldValues,
>({
	excludeIDs,
	onSuccess,
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate' | 'multiple'> & {
	value: number | null;
	onUpdate: (value: number | null) => void;
	onSuccess?: (data?: ArchitecturalProjectEntity) => void;
	excludeIDs?: number[];
}) {
	const { data, isLoading } = useGetArchitecturalProjectOptions({
		// excludeIds:
		// 	excludeIDs && excludeIDs.length > 0 ? excludeIDs.join(',') : undefined,
		excludeIds:
			excludeIDs && excludeIDs.length > 0 ? excludeIDs.map(String) : undefined,
	});

	return (
		<Select
			{...props}
			loading={isLoading}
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
			filterable
			options={data ?? []}
			size="l"
			width="max"
			value={
				props.value === null || !props.value ? [] : [props.value.toString()]
			}
			onUpdate={(values) => {
				props.onUpdate(values[0] ? Number(values[0]) : null);
			}}
		/>
	);
}
