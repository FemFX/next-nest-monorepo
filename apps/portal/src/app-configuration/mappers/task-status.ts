import { TaskStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const taskStatusMapper: Record<TaskStatus, string> = {
	[TaskStatus.Open]: 'Открыта',
	[TaskStatus.InProgress]: 'В процессе',
	[TaskStatus.Done]: 'На проверке',
	[TaskStatus.Completed]: 'Завершено',
};
export const taskStatusToPrevMapper: Record<TaskStatus, string> = {
	[TaskStatus.Open]: 'Вернуть в список',
	[TaskStatus.InProgress]: 'Вернуть в работу',
	[TaskStatus.Done]: 'Вернуть на проверку',
	[TaskStatus.Completed]: '',
};
export const taskStatusToNextMapper: Record<TaskStatus, string> = {
	[TaskStatus.Open]: '',
	[TaskStatus.InProgress]: 'Взять в работу',
	[TaskStatus.Done]: 'Отдать на проверку',
	[TaskStatus.Completed]: 'Завершить',
};

export const taskStatusOptions = getOptions(
	Object.values(TaskStatus),
	taskStatusMapper,
);
