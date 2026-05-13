import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';
import type { UserEntity } from '@manage-easy/sdk/types';

import { UserLink } from '@/components/ui/user-link';

export function UserColumn({
	value,
}: DataTableColumnOptionalProps<UserEntity>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(user) => <UserLink user={user} />}
		/>
	);
}
