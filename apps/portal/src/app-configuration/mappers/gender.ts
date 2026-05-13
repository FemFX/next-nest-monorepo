import { Gender } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const genderMapper: Record<Gender, string> = {
	[Gender.Male]: 'Мужской',
	[Gender.Female]: 'Женский',
	[Gender.Ambiguous]: 'Неизвестный',
};

export const genderOptions = getOptions(Object.values(Gender), genderMapper);
