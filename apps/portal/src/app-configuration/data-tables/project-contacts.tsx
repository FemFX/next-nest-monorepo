'use client';

import { useAbility } from '@/lib/casl/components/ability.provider';
import NiceModal from '@ebay/nice-modal-react';
import { Icon } from '@gravity-ui/uikit';
import { DataTable, EmailColumn, PhoneColumn } from '@manage-easy/data-table';

import { useUser } from '@/components/providers/session.provider';
import { Link } from '@/components/ui/link';
import { dynamicComponent } from '@/utils/dynamic-component';
import { TrashBin } from '@gravity-ui/icons';
import { useGetProjectContacts } from '@manage-easy/sdk/hooks/projectContacts';
import { ProjectContactEntity } from '@manage-easy/sdk/types';

const DeleteProjectContactDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project-contact').then(
		(e) => e.DeleteProjectContactDialog,
	),
);

export function ProjectContactsDataTable({ projectId }: { projectId: number }) {
	const { data, isLoading } = useGetProjectContacts(projectId);
	const user = useUser();
	const ability = useAbility();

	return (
		<DataTable
			gridId="project-contacts"
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => `${row.data.projectId}-${row.data.contactId}`}
			actions={(row) => [
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// TODO ProjectContact
					hidden: !ability.can('delete', 'ProjectMember'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteProjectContactDialog, {
							projectId,
							contactId: row.contactId,
							fullName: row.contact.fullName,
						}),
				},
			]}
			columns={[
				{
					colId: 'contact.fullName',
					headerName: 'Участник',
					cellRenderer: ({ data }: { data: ProjectContactEntity }) => (
						<Link href={`/contacts/${data.contactId}`}>
							{data.contact.fullName}
						</Link>
					),
				},
				{
					field: 'contact.email',
					headerName: 'Email',
					getQuickFilterText: ({ value }) => value,
					cellRenderer: EmailColumn,
				},
				{
					field: 'contact.phone',
					headerName: 'Телефон',
					getQuickFilterText: ({ value }) => value,
					cellRenderer: PhoneColumn,
				},
				{ field: 'comment', headerName: 'Комментарий' },
			]}
		/>
	);
}
