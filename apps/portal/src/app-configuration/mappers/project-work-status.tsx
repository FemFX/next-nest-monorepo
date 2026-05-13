import { ProjectWorkStatus } from '@manage-easy/sdk/types';

import { Bulb, CircleCheck, Clock, PersonWorker } from '@gravity-ui/icons';
import { Icon, LabelProps } from '@gravity-ui/uikit';
import { ReactElement } from 'react';
import { getOptions } from './_options';

export const projectWorkStatusMapper: Record<ProjectWorkStatus, string> = {
	[ProjectWorkStatus.Open]: 'Не начато',
	[ProjectWorkStatus.InProgress]: 'В процессе',
	[ProjectWorkStatus.Done]: 'Выполнена',
	[ProjectWorkStatus.Completed]: 'Завершена',
	// [ProjectWorkStatus.People]: 'Люди',
};

export const projectWorkStatusIconMapper: Record<
	ProjectWorkStatus,
	ReactElement
> = {
	[ProjectWorkStatus.Open]: <Icon size={14} data={Clock} />,
	[ProjectWorkStatus.InProgress]: <Icon size={14} data={PersonWorker} />,
	[ProjectWorkStatus.Done]: <Icon size={14} data={Bulb} />,
	[ProjectWorkStatus.Completed]: <Icon size={14} data={CircleCheck} />,
};
export const projectWorkStatusThemeMapper: Record<
	ProjectWorkStatus,
	LabelProps['theme']
> = {
	[ProjectWorkStatus.Open]: 'normal',
	[ProjectWorkStatus.InProgress]: 'info',
	[ProjectWorkStatus.Done]: 'warning',
	[ProjectWorkStatus.Completed]: 'success',
};

export const projectWorkStatusOptions = getOptions(
	Object.values(ProjectWorkStatus),
	projectWorkStatusMapper,
);
