import { WorkActStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const workActStatusMapper: Record<WorkActStatus, string> = {
	[WorkActStatus.Open]: 'Открыт',
	[WorkActStatus.InProgress]: 'В процессе',
	[WorkActStatus.Done]: 'Выполнен',
};

export const workActStatusOptions = getOptions(
	Object.values(WorkActStatus),
	workActStatusMapper,
);
