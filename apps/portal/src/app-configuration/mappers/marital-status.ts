import { Gender, MaritalStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const maritalStatusMapper: Record<MaritalStatus, string> = {
	[MaritalStatus.Married]: 'Женат/Замужем',
	[MaritalStatus.Undisclosed]: 'Не известно',
	[MaritalStatus.NotMarried]: 'Не состоит',
};
export const maleMaritalStatusMapper: Record<MaritalStatus, string> = {
	[MaritalStatus.Married]: 'Женат',
	[MaritalStatus.Undisclosed]: 'Не известно',
	[MaritalStatus.NotMarried]: 'Не состоит',
};
export const femaleMaritalStatusMapper: Record<MaritalStatus, string> = {
	[MaritalStatus.Married]: 'Замужем',
	[MaritalStatus.Undisclosed]: 'Не известно',
	[MaritalStatus.NotMarried]: 'Не состоит',
};

export const maritalStatusOptions = getOptions(
	Object.values(MaritalStatus),
	maritalStatusMapper,
);
export const maleMaritalStatusOptions = getOptions(
	Object.values(MaritalStatus),
	maleMaritalStatusMapper,
);
export const femaleMaritalStatusOptions = getOptions(
	Object.values(MaritalStatus),
	femaleMaritalStatusMapper,
);

export const maritalStatusOptionsByGender = (gender?: Gender) => {
	switch (gender) {
		case Gender.Female:
			return femaleMaritalStatusOptions;
		case Gender.Male:
			return maleMaritalStatusOptions;
		default:
			return maritalStatusOptions;
	}
};

export const maritalStatusMapperByGender = (gender?: Gender) => {
	switch (gender) {
		case Gender.Female:
			return femaleMaritalStatusMapper;
		case Gender.Male:
			return maleMaritalStatusMapper;
		default:
			return maritalStatusMapper;
	}
};
