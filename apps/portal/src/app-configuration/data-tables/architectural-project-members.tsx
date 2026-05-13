'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { DataTable, EmailColumn, PhoneColumn } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import type { ArchitecturalProjectMemberEntity } from '@manage-easy/sdk/types';

import { RoleColumn } from '@/app-configuration/data-table-columns/role';
import { roleOptions } from '@/app-configuration/mappers/role';
import { useAbility } from '@/lib/casl/components/ability.provider';

import { useUser } from '@/components/providers/session.provider';
import { Link } from '@/components/ui/link';
import { useUsers } from '@/components/users-context';
import { dynamicComponent } from '@/utils/dynamic-component';
import { useGetArchitecturalProjectMembers } from '@manage-easy/sdk/hooks/architecturalProjectMembers';

const DeleteArchitecturalProjectMemberDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-architectural-project-member').then(
		(e) => e.DeleteArchitecturalProjectMemberDialog,
	),
);

export function ArchitecturalProjectMembersDataTable({
	architecturalProjectId,
}: { architecturalProjectId: number }) {
	const { data, isLoading } = useGetArchitecturalProjectMembers(
		architecturalProjectId,
	);
	const user = useUser();
	const ability = useAbility();
	const { users } = useUsers();
	return (
		<DataTable
			gridId="architectural-project-members"
			data={data ?? []}
			loading={isLoading}
			columns={[
				{
					colId: 'user.role',
					headerName: 'Роль',
					cellRenderer: ({
						data,
					}: { data: ArchitecturalProjectMemberEntity }) => (
						<RoleColumn value={users[data.userId].role} />
					),
					filter: SelectFilter('role', 'Роль', roleOptions),
				},
				{
					colId: 'user.displayName',
					headerName: 'Участник',
					cellRenderer: ({
						data,
					}: { data: ArchitecturalProjectMemberEntity }) => (
						<Link href={`/users/${data.userId}`}>
							{users[data.userId].displayName}
						</Link>
					),
				},
				{
					colId: 'user.email',
					headerName: 'Email',
					cellRenderer: ({
						data,
					}: { data: ArchitecturalProjectMemberEntity }) => (
						<EmailColumn value={users[data.userId].email} />
					),
				},
				{
					colId: 'user.phone',
					headerName: 'Телефон',
					cellRenderer: ({
						data,
					}: { data: ArchitecturalProjectMemberEntity }) => (
						<PhoneColumn value={users[data.userId].phone} />
					),
				},
				{
					headerName: 'Действия',
					cellRenderer: ({
						data,
					}: { data: ArchitecturalProjectMemberEntity }) =>
						data.userId === user.id ? (
							<></>
						) : (
							<Button
								onClick={() =>
									NiceModal.show(DeleteArchitecturalProjectMemberDialog, {
										projectId: architecturalProjectId,
										userId: data.userId,
										displayName: users[data.userId].displayName,
									})
								}
							>
								Удалить
							</Button>
						),
					hide: !ability.can('delete', 'ArchitecturalProjectMember'),
				},
			]}
		/>
	);
}
