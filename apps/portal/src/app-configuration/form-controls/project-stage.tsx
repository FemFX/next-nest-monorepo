import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetProjectStageOptions } from '@manage-easy/sdk/hooks/projectsStages';

export function ProjectStageSelect<T extends FieldValues = FieldValues>({
	projectId,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId: number;
}) {
	const { data, isLoading } = useGetProjectStageOptions({
		projectId,
	});

	return (
		<Select filterable loading={isLoading} options={data ?? []} {...props} />
	);
}
