import { CircleCheck } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { TaskStatus } from '@manage-easy/sdk/types';

import { useUpdateStatus } from '../hooks/use-update-status';

export function AcceptButton({ taskId }: { taskId: number }) {
	const { updateTaskStatus, isLoading } = useUpdateStatus(taskId);

	return (
		<Button
			onClick={() => updateTaskStatus(TaskStatus.Completed)}
			size="m"
			view="outlined-success"
			loading={isLoading}
		>
			<Icon data={CircleCheck} />
			Принять
		</Button>
	);
}
