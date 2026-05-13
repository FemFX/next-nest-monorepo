import { Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetProjectReportOptions } from '@manage-easy/sdk/hooks/projectReports';

export function ProjectReportSelect<T extends FieldValues = FieldValues>({
	projectId,
	...props
}: Omit<SelectProps<T>, 'options'> & {
	projectId: number;
}) {
	const { data, isLoading } = useGetProjectReportOptions({
		projectId,
	});

	return (
		<Select filterable loading={isLoading} options={data ?? []} {...props} />
	);
}
