import type { SelectProps } from '@gravity-ui/uikit';
import { useEditableFieldInput } from '@manage-easy/editable-fields';
import type { FieldValues, Path } from '@manage-easy/editable-fields';
import { ProjectReportSelect } from '../form-controls/project-report';

export function ProjectReportEditableField<T extends FieldValues>({
	path,
	multiple,
	projectId,
	...props
}: { path: Path<T> } & Omit<SelectProps, 'options' | 'value' | 'onUpdate'> & {
		projectId: number;
	}) {
	const { value, handleChange } = useEditableFieldInput<T>(path);

	return (
		<ProjectReportSelect
			projectId={projectId}
			name={path}
			className="w-full"
			size="l"
			value={
				multiple
					? // @ts-ignore
						value.map((e) => e.toString())
					: value === null || !value
						? []
						: [value.toString()]
			}
			onUpdate={(values) => {
				handleChange(
					// @ts-expect-error
					Number(values),
				);
			}}
			{...props}
		/>
	);
}
