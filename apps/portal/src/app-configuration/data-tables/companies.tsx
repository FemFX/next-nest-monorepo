'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import {
	DataTable,
	EmailColumn,
	PhoneColumn,
	UrlColumn,
} from '@manage-easy/data-table';
import { useGetCompanyLegalEntities } from '@manage-easy/sdk/hooks/legalEntities';
import type { CompanyLegalEntity } from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';

const DeleteCompanyDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-company').then(
		(e) => e.DeleteCompanyDialog,
	),
);

export function CompaniesDataTable() {
	const { data, isLoading } = useGetCompanyLegalEntities();

	const router = useRouter();
	// const ability = useAbility();

	return (
		<DataTable
			gridId="companies"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => {
						router.push(routes.company(row.id));
					},
				},
				{
					action: () =>
						NiceModal.show(DeleteCompanyDialog, { companyId: row.id }),
					iconStart: <Icon data={TrashBin} size={15} />,
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'Company'),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					// width: 150,
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'shortName',
					headerName: 'Краткое название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'inn',
					headerName: 'ИНН',
					// width: 130
				},
				{
					field: 'kpp',
					headerName: 'КПП',
					// width: 110
				},
				// { field: 'ogrn', headerName: 'ОГРН', width: 150 },
				// { field: 'okpo', headerName: 'ОКПО', width: 130 },
				{
					field: 'email',
					headerName: 'Email',
					cellRenderer: EmailColumn,
					// width: 150,
				},
				{
					field: 'phone',
					headerName: 'Телефон',
					cellRenderer: PhoneColumn,
					// width: 170,
				},
				{
					field: 'website',
					headerName: 'Веб-сайт',
					cellRenderer: UrlColumn,
					// width: 170,
				},
				{
					field: 'legalAddress',
					headerName: 'Юридический адрес',
					// width: 500
				},
				{
					colId: 'director',
					headerName: 'Подписант',
					cellRenderer: ({ data }: { data: CompanyLegalEntity }) =>
						[data.directorSurname, data.directorName, data.directorPatronymic]
							.filter((e) => !!e)
							.join(' '),
					// width: 200,
				},
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.company(event.data.id));
				}
			}}
		/>
	);
}
