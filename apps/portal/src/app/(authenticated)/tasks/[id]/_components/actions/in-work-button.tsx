import { CirclePlay } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { TaskStatus } from '@manage-easy/sdk/types';

import { useUpdateStatus } from '../hooks/use-update-status';

export function InWorkButton({ taskId }: { taskId: number }) {
	const { updateTaskStatus, isLoading } = useUpdateStatus(taskId);

	return (
		<Button
			onClick={() => updateTaskStatus(TaskStatus.InProgress)}
			size="m"
			view="action"
			loading={isLoading}
		>
			<Icon data={CirclePlay} />
			Взять в работу
		</Button>
	);
}
