import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';

import { Storey, storeyMapper } from '@/app-configuration/mappers/storey';

export function StoreyColumn({ value }: DataTableColumnOptionalProps<Storey>) {
	return (
		<BaseColumn value={value} renderValue={(storey) => storeyMapper[storey]} />
	);
}
