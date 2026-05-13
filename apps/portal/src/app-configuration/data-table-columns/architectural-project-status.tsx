import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';
import type { ArchitecturalProjectStatus } from '@manage-easy/sdk/types';

import { ArchitecturalProjectStatusLabel } from '../labels/architectural-project-status';

export function ArchitecturalProjectStatusColumn({
	value,
}: DataTableColumnOptionalProps<ArchitecturalProjectStatus>) {
	return (
		<BaseColumn
			renderValue={(priority) => (
				<ArchitecturalProjectStatusLabel value={priority} />
			)}
			value={value}
		/>
	);
}
