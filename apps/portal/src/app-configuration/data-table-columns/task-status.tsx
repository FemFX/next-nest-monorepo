import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';
import type { TaskStatus } from '@manage-easy/sdk/types';

import { TaskStatusLabel } from '@/app-configuration/labels/task-status';

export function TaskStatusColumn({
	value,
}: DataTableColumnOptionalProps<TaskStatus>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(status) => <TaskStatusLabel value={status} />}
		/>
	);
}
