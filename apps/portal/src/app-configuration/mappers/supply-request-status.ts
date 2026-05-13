import { SupplyRequestStatus } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const supplyRequestStatusMapper: Record<SupplyRequestStatus, string> = {
	[SupplyRequestStatus.Accepted]: 'Принята в работу',
	[SupplyRequestStatus.New]: 'Новая заявка',
	[SupplyRequestStatus.Duplicate]: 'Дубликат',
	[SupplyRequestStatus.Done]: 'Выполнена',
};

export const supplyRequestStatusOptions = getOptions(
	Object.values(SupplyRequestStatus),
	supplyRequestStatusMapper,
);
