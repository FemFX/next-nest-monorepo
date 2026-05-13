'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Icon } from '@gravity-ui/uikit';
import { DataTable, EmailColumn, PhoneColumn } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import { useGetProjectMembers } from '@manage-easy/sdk/hooks/projectMembers';
import type { ProjectMemberEntity } from '@manage-easy/sdk/types';

import { RoleColumn } from '@/app-configuration/data-table-columns/role';
import { roleOptions } from '@/app-configuration/mappers/role';
import { useAbility } from '@/lib/casl/components/ability.provider';

import { useUser } from '@/components/providers/session.provider';
import { Link } from '@/components/ui/link';
import { dynamicComponent } from '@/utils/dynamic-component';
import { TrashBin } from '@gravity-ui/icons';

const DeleteProjectMemberDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project-member').then(
		(e) => e.DeleteProjectMemberDialog,
	),
);

export function ProjectMembersDataTable({ projectId }: { projectId: number }) {
	const { data, isLoading } = useGetProjectMembers(projectId);
	const user = useUser();
	const ability = useAbility();

	return (
		<DataTable
			gridId="project-members"
			getRowId={(row) => `${row.data.projectId}-${row.data.userId}`}
			actions={(row) => [
				{
					text: 'Удалить',
					theme: 'danger' as const,
					hidden:
						!ability.can('delete', 'ProjectMember') || row.user.id === user.id,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteProjectMemberDialog, {
							projectId,
							userId: row.user.id,
							displayName: row.user.displayName,
						}),
				},
			]}
			data={data ?? []}
			loading={isLoading}
			columns={[
				{
					field: 'user.role',
					headerName: 'Роль',
					cellRenderer: RoleColumn,
					filter: SelectFilter('role', 'Роль', roleOptions),
				},
				{
					colId: 'user.displayName',
					headerName: 'Участник',
					cellRenderer: ({ data }: { data: ProjectMemberEntity }) => (
						<Link href={`/users/${data.user.id}`}>{data.user.displayName}</Link>
					),
				},
				{ field: 'user.email', headerName: 'Email', cellRenderer: EmailColumn },
				{
					field: 'user.phone',
					headerName: 'Телефон',
					cellRenderer: PhoneColumn,
				},
			]}
		/>
	);
}
