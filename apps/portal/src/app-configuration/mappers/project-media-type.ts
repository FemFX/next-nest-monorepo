import { MediableEntity } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const projectMediaMapper: Record<MediableEntity, string> = {
	[MediableEntity.work]: 'Работа',
	[MediableEntity.stage]: 'Этап',
	[MediableEntity.report]: 'Отчет',
};

export const projectMediaOptions = getOptions(
	Object.values(MediableEntity),
	projectMediaMapper,
);
