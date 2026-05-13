import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';
import type { ProjectStatus } from '@manage-easy/sdk/types';

import { ProjectStatusLabel } from '@/app-configuration/labels/project-status';

export function ProjectStatusColumn({
	value,
}: DataTableColumnOptionalProps<ProjectStatus>) {
	return (
		<BaseColumn
			renderValue={(priority) => <ProjectStatusLabel value={priority} />}
			value={value}
		/>
	);
}
