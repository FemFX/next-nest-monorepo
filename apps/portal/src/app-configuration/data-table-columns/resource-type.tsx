import { BaseColumn } from '@manage-easy/data-table';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import type { ResourceType } from '@manage-easy/sdk/types';

import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';

export function ResourceTypeColumn({
	value,
}: DataTableColumnOptionalProps<ResourceType>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(resourceType) => <ResourceTypeLabel value={resourceType} />}
		/>
	);
}
