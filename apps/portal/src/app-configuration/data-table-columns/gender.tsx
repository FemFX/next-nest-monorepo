import { BaseColumn } from '@manage-easy/data-table';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import type { Gender } from '@manage-easy/sdk/types';

import { genderMapper } from '@/app-configuration/mappers/gender';

export function GenderColumn({ value }: DataTableColumnOptionalProps<Gender>) {
	return (
		<BaseColumn value={value} renderValue={(gender) => genderMapper[gender]} />
	);
}
