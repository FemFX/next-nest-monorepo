import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';

import { MaterialLabel } from '@/app-configuration/labels/material';
import { Material } from '@/app-configuration/mappers/material';

export function MaterialColumn({
	value,
}: DataTableColumnOptionalProps<Material>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(material) => <MaterialLabel value={material} />}
		/>
	);
}
