import { ResourceType } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const resourceTypeMapper: Record<ResourceType, string> = {
	[ResourceType.Material]: 'Материал',
	[ResourceType.Mechanisms]: 'Механизм',
	[ResourceType.Overhead]: 'Косвенные',
	// [ResourceType.People]: 'Люди',
};

export const resourceTypeOptions = getOptions(
	Object.values(ResourceType),
	resourceTypeMapper,
);
