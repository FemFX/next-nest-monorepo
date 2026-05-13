'use client';

import { ContactTypeLabel } from '@/app-configuration/labels/contact-type';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable, EmailColumn, PhoneColumn } from '@manage-easy/data-table';
import { useGetCounterpartyContacts } from '@manage-easy/sdk/hooks/counterpartyContacts';
import { ContactOnCounterpartyEntity } from '@manage-easy/sdk/types';

const DeleteCounterpartyOnContactDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-counterparty-on-contact').then(
		(e) => e.DeleteCounterpartyOnContactDialog,
	),
);
const UpdateContactOnCounterpartyModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-contact-on-counterparty').then(
		(e) => e.UpdateContactOnCounterpartyModal,
	),
);

export function CounterpartyContactsDataTable({
	counterpartyId,
}: {
	counterpartyId: number;
}) {
	const { data, isLoading } = useGetCounterpartyContacts(counterpartyId);

	return (
		<DataTable
			gridId="contacts-on-counterparties"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => `${row.data.counterpartyId}-${row.data.contactId}`}
			actions={(row) => [
				{
					text: 'Редактировать',
					iconStart: <Icon data={Pencil} size={15} />,
					action: () =>
						NiceModal.show(UpdateContactOnCounterpartyModal, {
							contactId: row.contact.id,
							counterpartyId: row.counterpartyId,
							initial: { comment: row.comment },
						}),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteCounterpartyOnContactDialog, {
							contactId: row.contact.id,
							counterpartyId: row.counterpartyId,
						}),
				},
			]}
			columns={[
				{
					field: 'comment',
					headerName: 'Примечание',
					// width: 170,
				},
				{
					field: 'contact.fullName',
					headerName: 'Контакт',
					// width: 250,
					cellRenderer: ({ data }: { data: ContactOnCounterpartyEntity }) => (
						<Link href={routes.contact(data.contact.id)}>
							{data.contact.fullName}
						</Link>
					),
				},
				{
					colId: 'contact.types',
					headerName: 'Тип',
					cellRenderer: ({ data }: { data: ContactOnCounterpartyEntity }) => (
						<div className="flex gap-2">
							{data.contact.types.map((type) => (
								<ContactTypeLabel key={type} value={type} />
							))}
						</div>
					),
				},
				{
					field: 'contact.phone',
					headerName: 'Телефон',
					getQuickFilterText: ({ value }) => value,
					cellRenderer: PhoneColumn,
				},
				{
					field: 'contact.email',
					headerName: 'Email',
					getQuickFilterText: ({ value }) => value,
					cellRenderer: EmailColumn,
				},
			]}
			onRowDoubleClicked={async (event) => {
				if (event.data) {
					await NiceModal.show(UpdateContactOnCounterpartyModal, {
						contactId: event.data.contact.id,
						counterpartyId: event.data.counterpartyId,
						initial: { comment: event.data.comment },
					});
				}
			}}
		/>
	);
}
