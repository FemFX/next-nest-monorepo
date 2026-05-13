import { BaseColumn } from '@manage-easy/data-table';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import type { Role } from '@manage-easy/sdk/types';

import { roleMapper } from '@/app-configuration/mappers/role';

export function RoleColumn({ value }: DataTableColumnOptionalProps<Role>) {
	return <BaseColumn value={value} renderValue={(role) => roleMapper[role]} />;
}
