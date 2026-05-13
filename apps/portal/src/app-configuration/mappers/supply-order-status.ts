import { SupplyOrderStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const supplyOrderStatusMapper: Record<SupplyOrderStatus, string> = {
	[SupplyOrderStatus.InProgress]: 'Открыт',
	[SupplyOrderStatus.InProduction]: 'В производстве',
	[SupplyOrderStatus.InDelivery]: 'В пути',
	[SupplyOrderStatus.Done]: 'Выполнен',
};

export const supplyOrderStatusOptions = getOptions(
	Object.values(SupplyOrderStatus),
	supplyOrderStatusMapper,
);
