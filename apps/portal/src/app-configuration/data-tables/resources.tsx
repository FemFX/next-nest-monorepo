'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { BooleanColumn, DataTable } from '@manage-easy/data-table';
import { UrlColumn } from '@manage-easy/data-table';
import { useGetResources } from '@manage-easy/sdk/hooks/resources';
import type { ResourceEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useRouter } from 'next/navigation';

import {
	defaultArchivedColumn,
	defaultMetaColumns,
} from '@/app-configuration/data-tables/base/default-meta-columns';

import { Link } from '@/components/ui/link';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { UnitMeasureColumn } from '../data-table-columns/unit-measure';
import { UnitMeasureFilter } from '../filters/unit-measure';
import { ResourceTypeLabel } from '../labels/resource-type';

const DeleteResourceDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-resource').then(
		(e) => e.DeleteResourceDialog,
	),
);

export function ResourcesDataTable() {
	const router = useRouter();

	const ability = useAbility();

	const { data, isLoading } = useGetResources();

	return (
		<DataTable
			gridId="resources"
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.resource(row.id)),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					hidden: !ability.can('delete', 'Resource'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteResourceDialog, { resourceId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Ресурс',
					cellRenderer: ({ data }: { data: ResourceEntity }) => (
						<div className="flex items-center gap-3">
							<ResourceTypeLabel value={data.type} />
							<Link href={routes.resource(data.id)}>{data.title}</Link>
						</div>
					),
					getQuickFilterText: ({ value }) => value,
					// width: 700,
				},
				{
					field: 'unitPrice',
					headerName: 'Цена, ед',
					// width: 140,
					cellRenderer: ({ data }: { data: ResourceEntity }) =>
						formatPrice(data.unitPrice),
				},
				{
					field: 'unitMeasure',
					headerName: 'Ед. измерения',
					// width: 170,
					cellRenderer: UnitMeasureColumn,
					filterValueGetter: ({ data }) => data?.unitMeasure.title,
					filter: UnitMeasureFilter,
				},
				{
					field: 'url',
					headerName: 'Ссылка',
					// width: 200,
					cellRenderer: UrlColumn,
				},
				{
					field: 'isInteger',
					headerName: 'Целое?',
					// width: 120,
					cellRenderer: BooleanColumn,
				},
				defaultArchivedColumn,
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.resource(event.data.id));
				}
			}}
		/>
	);
}
