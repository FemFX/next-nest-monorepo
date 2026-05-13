import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetProjectOptions } from '@manage-easy/sdk/hooks/projects';

export function ProjectSelect<T extends FieldValues = FieldValues>({
	...props
}: Omit<SelectProps<T>, 'options' | 'value' | 'onUpdate' | 'multiple'> & {
	value: number | null;
	onUpdate: (value: number | null) => void;
}) {
	const { data, isLoading } = useGetProjectOptions();

	return (
		<Select
			{...props}
			loading={isLoading}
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
