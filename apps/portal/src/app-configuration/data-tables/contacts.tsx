'use client';

import {
	Actions,
	Column,
	DataTable,
	DateColumn,
	EmailColumn,
	PhoneColumn,
	SelectFilter,
} from '@manage-easy/data-table';
import { useGetContacts } from '@manage-easy/sdk/hooks/contacts';
import { useRouter } from 'next/navigation';

import { ContactsCollectionWrapper } from '@/app-configuration/collection-wrappers/contact-collection-wrapper';
import { GenderColumn } from '@/app-configuration/data-table-columns/gender';
import { MaritalStatusColumn } from '@/app-configuration/data-table-columns/marital-status';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { genderOptions } from '@/app-configuration/mappers/gender';
import { maritalStatusOptions } from '@/app-configuration/mappers/marital-status';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import {
	ContactEntity,
	ContactType,
	GetContactsResponse,
} from '@manage-easy/sdk/types';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';
import { useCallback, useMemo } from 'react';
import { ContactTypeLabel } from '../labels/contact-type';

const DeleteContactDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-contact').then(
		(e) => e.DeleteContactDialog,
	),
);

export function ContactsDataTable() {
	const [tab] = useQueryState(
		'view',
		parseAsStringEnum([...Object.values(ContactType), 'all']).withDefault(
			'all',
		),
	);
	const { data, isLoading } = useGetContacts();

	const filteredData =
		tab === 'all'
			? (data ?? [])
			: (data ?? []).filter((item) =>
					item.types.includes(
						(tab.charAt(0).toUpperCase() + tab.slice(1)) as ContactType,
					),
				);

	return (
		<ContactsCollectionWrapper
			isEmpty={!isLoading && filteredData?.length === 0}
		>
			<DataTableInner
				// key={`contacts-${tab}`}
				id={`contacts${tab === 'all' ? '' : `-${tab}`}`}
				isLoading={isLoading}
				data={filteredData}
			/>
		</ContactsCollectionWrapper>
	);
}

function DataTableInner({
	isLoading,
	id,
	data,
}: { id: string; isLoading: boolean; data: GetContactsResponse }) {
	const router = useRouter();
	const ability = useAbility();

	const columns = useMemo<Column<ContactEntity>[]>(
		() => [
			{
				field: 'fullName',
				headerName: 'Контакт',
				getQuickFilterText: ({ value }) => value,
				// width: 250,
			},
			{
				colId: 'types',
				headerName: 'Тип',
				cellRenderer: ({ data }: { data: ContactEntity }) => (
					<div className="flex gap-2">
						{data.types.map((type) => (
							<ContactTypeLabel key={type} value={type} />
						))}
					</div>
				),
			},
			{
				field: 'phone',
				headerName: 'Телефон',
				getQuickFilterText: ({ value }) => value,
				cellRenderer: PhoneColumn,
			},
			{
				field: 'email',
				headerName: 'Email',
				getQuickFilterText: ({ value }) => value,
				cellRenderer: EmailColumn,
			},
			{
				field: 'birthday',
				headerName: 'День рождения',
				// width: 180,
				cellRenderer: DateColumn,
				filter: 'agDateColumnFilter',
			},
			{
				field: 'gender',
				headerName: 'Пол',
				// width: 140,
				cellRenderer: GenderColumn,
				filter: SelectFilter('gender', 'Пол', genderOptions),
			},
			{
				field: 'maritalStatus',
				headerName: 'Семейное положение',
				// width: 220,
				cellRenderer: MaritalStatusColumn,
				filter: SelectFilter(
					'maritalStatus',
					'Семейное положение',
					maritalStatusOptions,
				),
			},
			...defaultMetaColumns,
		],
		[],
	);

	const actions = useCallback<Actions<ContactEntity>>(
		(row) => [
			{
				text: 'Открыть',
				iconStart: <Icon data={Eye} size={15} />,
				action: () => {
					router.push(routes.contact(row.id));
				},
			},
			{
				action: () =>
					NiceModal.show(DeleteContactDialog, { contactId: row.id }),
				iconStart: <Icon data={TrashBin} size={15} />,
				text: 'Удалить',
				theme: 'danger' as const,
				hidden: !ability.can('delete', 'Contact'),
			},
		],
		[ability.can, router.push],
	);

	return (
		<DataTable
			gridId={id}
			loading={isLoading}
			data={data}
			getRowId={(row) => row.data.id.toString()}
			actions={actions}
			columns={columns}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.contact(event.data.id));
				}
			}}
		/>
	);
}
