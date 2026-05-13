import { ProjectLabel } from '@/components/project-label';
import { Plus } from '@gravity-ui/icons';
import { Button, Icon, Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetProjectLabels } from '@manage-easy/sdk/hooks/projectLabels';
import type { ProjectLabelEntity } from '@manage-easy/sdk/types';
import { CreateProjectLabelButton } from '../create-buttons/create-project-label-button';

export function LabelSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: SelectProps<T> & {
	onSuccess?: (data: ProjectLabelEntity) => void;
}) {
	const { data: labels, isLoading } = useGetProjectLabels();
	return (
		<Select
			renderFilter={() => (
				<CreateProjectLabelButton size="s" onSuccess={onSuccess} isFlat />
			)}
			options={
				labels?.map((item) => ({
					content: item.title,
					title: item.color,
					value: item.id.toString(),
					// data:item.color
				})) ?? []
			}
			loading={isLoading}
			renderOption={(option) => (
				<ProjectLabel
					color={option.title ?? '#000'}
					title={option.content?.toString() ?? 'Black'}
				/>
			)}
			controlClassName="max-w-[300px]!"
			renderControl={({ triggerProps }) => (
				<Button size="s" {...triggerProps}>
					<Icon size={14} data={Plus} />
				</Button>
			)}
			className="size-full!"
			filterable
			placeholder="Выберите метку"
			size="s"
			width="max"
			{...props}
		/>
	);
}
