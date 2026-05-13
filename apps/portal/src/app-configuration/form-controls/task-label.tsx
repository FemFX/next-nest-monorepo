import { TaskLabel } from '@/components/task-label';
import { Plus } from '@gravity-ui/icons';
import { Button, Icon, Select, type SelectProps } from '@gravity-ui/uikit';
import type { FieldValues } from '@manage-easy/editable-fields';
import { useGetTaskLabels } from '@manage-easy/sdk/hooks/taskLabels';
import type { TaskLabelEntity } from '@manage-easy/sdk/types';
import { CreateTaskLabelButton } from '../create-buttons/create-task-label-button';

export function LabelSelect<T extends FieldValues = FieldValues>({
	onSuccess,
	...props
}: SelectProps<T> & {
	onSuccess?: (data: TaskLabelEntity) => void;
}) {
	const { data: labels, isLoading } = useGetTaskLabels();
	return (
		<Select
			renderFilter={() => (
				<CreateTaskLabelButton size="s" onSuccess={onSuccess} isFlat />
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
				<TaskLabel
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
