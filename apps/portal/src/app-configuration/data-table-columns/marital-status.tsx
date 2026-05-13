import { BaseColumn } from '@manage-easy/data-table';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import type { MaritalStatus } from '@manage-easy/sdk/types';

import { maritalStatusMapper } from '@/app-configuration/mappers/marital-status';

export function MaritalStatusColumn({
	value,
}: DataTableColumnOptionalProps<MaritalStatus>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(maritalStatus) => maritalStatusMapper[maritalStatus]}
		/>
	);
}
