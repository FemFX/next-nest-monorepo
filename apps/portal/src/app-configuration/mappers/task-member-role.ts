import { TaskMemberRole } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const taskMemberRoleMapper: Record<TaskMemberRole, string> = {
	[TaskMemberRole.Assignee]: 'Исполнитель',
	[TaskMemberRole.Observer]: 'Наблюдатель',
	[TaskMemberRole.Creator]: 'Постановщик',
	[TaskMemberRole.CoAssignee]: 'Соисполнитель',
};

export const taskMemberRoleOptions = getOptions(
	Object.values(TaskMemberRole),
	taskMemberRoleMapper,
);
