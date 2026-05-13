'use client';

import { DataTable } from '@manage-easy/data-table';
import { BooleanColumn } from '@manage-easy/data-table';
import { EmailColumn } from '@manage-easy/data-table';
import { PhoneColumn } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import { useGetUsers } from '@manage-easy/sdk/hooks/users';
import type { UserEntity } from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { UsersCollectionWrapper } from '@/app-configuration/collection-wrappers/users-collection-wrapper';
import { RoleColumn } from '@/app-configuration/data-table-columns/role';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { roleOptions } from '@/app-configuration/mappers/role';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { Eye } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';

export function UsersDataTable() {
	const { data, isLoading } = useGetUsers();

	const router = useRouter();

	return (
		<UsersCollectionWrapper isEmpty={!isLoading && data?.length === 0}>
			<DataTable
				gridId="users"
				data={data ?? []}
				loading={isLoading}
				getRowId={(row) => row.data.id.toString()}
				columns={[
					{
						field: 'role',
						headerName: 'Роль',
						cellRenderer: RoleColumn,
						filter: SelectFilter('role', 'Роль', roleOptions),
					},
					{
						colId: 'contact',
						headerName: 'Пользователь',
						cellRenderer: ({ data }: { data: UserEntity }) =>
							data.contactId ? (
								<Link href={routes.contact(data.contactId)}>
									{data.displayName}
								</Link>
							) : (
								data.displayName
							),
						getQuickFilterText: ({ data }) => data.displayName,
						filterValueGetter: ({ data }) => data?.displayName ?? '',
						minWidth: 350,
					},
					{
						field: 'phone',
						headerName: 'Телефон',
						getQuickFilterText: ({ data: { phone } }: { data: UserEntity }) =>
							phone ?? '',
						cellRenderer: PhoneColumn,
					},
					{
						field: 'email',
						headerName: 'Email',
						cellRenderer: EmailColumn,
					},
					// {
					// 	field: 'contact.birthday',
					// 	headerName: 'День рождения',
					// 	width: 180,
					// 	filter: 'agDateColumnFilter',
					// 	cellRenderer: DateColumn,
					// },
					// {
					// 	field: 'contact.gender',
					// 	headerName: 'Пол',
					// 	width: 140,
					// 	cellRenderer: GenderColumn,
					// 	filter: SelectFilter('contact.gender', 'Пол', genderOptions),
					// },
					// {
					// 	field: 'contact.maritalStatus',
					// 	headerName: 'Семейное положение',
					// 	width: 220,
					// 	cellRenderer: MaritalStatusColumn,
					// 	filter: SelectFilter(
					// 		'contact.maritalStatus',
					// 		'Семейное положение',
					// 		maritalStatusOptions,
					// 	),
					// },
					{
						field: 'isBanned',
						headerName: 'Заблокирован?',
						cellRenderer: BooleanColumn,
					},
					...defaultMetaColumns,
				]}
				actions={(row) => [
					{
						text: 'Открыть',
						action: () => router.push(routes.user(row.id)),
						iconStart: <Icon data={Eye} size={15} />,
					},
				]}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(routes.user(event.data.id));
					}
				}}
			/>
		</UsersCollectionWrapper>
	);
}
