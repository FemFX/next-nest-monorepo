import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';

export function AreaColumn({ value }: DataTableColumnOptionalProps<number>) {
	return <BaseColumn value={value} renderValue={(area) => `${area} м²`} />;
}
