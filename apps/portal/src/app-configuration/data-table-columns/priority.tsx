import { BaseColumn } from '@manage-easy/data-table';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import type { Priority } from '@manage-easy/sdk/types';

import { PriorityLabel } from '@/app-configuration/labels/priority';

export function PriorityColumn({
	value,
}: DataTableColumnOptionalProps<Priority>) {
	return (
		<BaseColumn
			renderValue={(priority) => <PriorityLabel value={priority} />}
			value={value}
		/>
	);
}
