import type { TaskEntity } from '@manage-easy/sdk/types';
import { TaskStatus } from '@manage-easy/sdk/types';

import { taskStatusMapper } from '@/app-configuration/mappers/task-status';

export const updateSortIndices = (tasks: TaskEntity[]) => {
	return tasks.map((task, index) => ({ ...task, order: index }));
};

const borderMapper: Record<TaskStatus, string> = {
	[TaskStatus.Open]: 'border-b-black/10',
	[TaskStatus.InProgress]: 'border-b-[#BD8E4B]',
	[TaskStatus.Done]: 'border-b-[#552d8b]',
	[TaskStatus.Completed]: 'border-b-[#2D8B5D]',
};
export function prepareColumns(data: TaskEntity[]) {
	return Object.values(TaskStatus).map((status) => ({
		status,
		title: taskStatusMapper[status],
		borderClassName: borderMapper[status],
		tasks: data
			.filter((task) => task.status === status)
			.sort((a, b) => a.order - b.order),
	}));
}

export function reorder<T>(columns: T[], startIndex: number, endIndex: number) {
	const result = Array.from(columns);
	const [removed] = result.splice(startIndex, 1);
	if (removed) {
		result.splice(endIndex, 0, removed);
	}

	return result;
}
