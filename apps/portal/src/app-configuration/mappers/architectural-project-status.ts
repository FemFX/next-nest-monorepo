import { ArchitecturalProjectStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const architecturalProjectStatusMapper: Record<
	ArchitecturalProjectStatus,
	string
> = {
	[ArchitecturalProjectStatus.Cancelled]: 'Отменен',
	[ArchitecturalProjectStatus.Draft]: 'Планирование',
	[ArchitecturalProjectStatus.Completed]: 'Завершен',
	[ArchitecturalProjectStatus.OnHold]: 'На паузе',
	[ArchitecturalProjectStatus.InProgress]: 'В процессе',
	[ArchitecturalProjectStatus.Done]: 'Спроектирован',
};

export const architecturalProjectStatusOptions = getOptions(
	Object.values(ArchitecturalProjectStatus),
	architecturalProjectStatusMapper,
);
