import { TaskStatus } from '@manage-easy/sdk/types';

export function nextTaskStatus(
	currentStatus: TaskStatus,
): TaskStatus | undefined {
	return Object.values(TaskStatus)[
		Object.values(TaskStatus).findIndex((s) => s === currentStatus) + 1
	];
}
export function prevTaskStatus(
	currentStatus: TaskStatus,
): TaskStatus | undefined {
	return Object.values(TaskStatus)[
		Object.values(TaskStatus).findIndex((s) => s === currentStatus) - 1
	];
}
