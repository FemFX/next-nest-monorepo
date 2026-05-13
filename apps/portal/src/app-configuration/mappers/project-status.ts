import { ProjectStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const projectStatusMapper: Record<ProjectStatus, string> = {
	[ProjectStatus.Cancelled]: 'Отменен',
	[ProjectStatus.Draft]: 'Подготовка',
	[ProjectStatus.Completed]: 'Сдан',
	[ProjectStatus.OnHold]: 'На паузе',
	[ProjectStatus.InProgress]: 'В процессе',
	[ProjectStatus.Done]: 'Завершен',
};

export const projectStatusOptions = getOptions(
	Object.values(ProjectStatus),
	projectStatusMapper,
);
