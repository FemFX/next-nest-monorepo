import { ServiceEntityType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const serviceTypeMapper: Record<ServiceEntityType, string> = {
	[ServiceEntityType.Iframe]: 'Iframe',
};

export const serviceTypeOptions = getOptions(
	Object.values(ServiceEntityType),
	serviceTypeMapper,
);
