import { Priority } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const priorityMapper: Record<Priority, string> = {
	[Priority.High]: 'Высокий',
	[Priority.Normal]: 'Нормальный',
	[Priority.Low]: 'Низкий',
};

export const priorityOptions = getOptions(
	Object.values(Priority),
	priorityMapper,
);
