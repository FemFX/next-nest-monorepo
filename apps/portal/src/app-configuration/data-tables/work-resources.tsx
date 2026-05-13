'use client';

import NiceModal from '@ebay/nice-modal-react';
import { DataTable, UrlColumn } from '@manage-easy/data-table';
import { BooleanColumn } from '@manage-easy/data-table';
import { useGetWorkResources } from '@manage-easy/sdk/hooks/workResources';
import type { ResourceOnWorkEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useRouter } from 'next/navigation';

const EditResourceOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-work-resource').then(
		(e) => e.EditResourceOnWorkModal,
	),
);
const DeleteResourceOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-work-resource').then(
		(e) => e.DeleteResourceOnWorkModal,
	),
);

export function WorkResourcesDataTable({ workId }: { workId: number }) {
	const { data, isLoading } = useGetWorkResources(workId);
	const router = useRouter();

	return (
		<DataTable
			gridId="resources-on-works"
			loading={isLoading}
			getRowId={(row) => `${row.data.workId}-${row.data.resourceId}`}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.resource(row.resource.id)),
				},
				{
					id: 'delete',
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteResourceOnWorkModal, {
							workId,
							resourceId: row.resource.id,
						}),
				},
			]}
			data={data ?? []}
			columns={[
				{
					field: 'resource.title',
					headerName: 'Ресурс',
					cellRenderer: ({ data }: { data: ResourceOnWorkEntity }) => (
						<div className="flex items-center gap-3">
							<ResourceTypeLabel value={data.resource.type} />
							<Link href={routes.resource(data.resource.id)}>
								{data.resource.title}
							</Link>
						</div>
					),
					// width: 300,
				},
				{
					field: 'volume',
					headerName: 'Объем',
					// width: 120,
					valueGetter: ({ data }) =>
						data
							? `${data.volume} ${data.resource.unitMeasure?.alias ?? ''}`
							: undefined,
				},
				{
					field: 'resource.unitPrice',
					headerName: 'Стоимость, ед',
					cellRenderer: ({ data }: { data: ResourceOnWorkEntity }) =>
						formatPrice(data.resource.unitPrice),
				},
				{
					field: 'volumeFrozen',
					headerName: 'Объем независимый?',
					cellRenderer: BooleanColumn,
				},
				{
					field: 'resource.isInteger',
					headerName: 'Объем целый?',
					cellRenderer: BooleanColumn,
				},
				{
					field: 'resource.url',
					headerName: 'Ссылка',
					// width: 200,
					cellRenderer: UrlColumn,
				},
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					return NiceModal.show(EditResourceOnWorkModal, {
						resourceOnWork: event.data,
					});
				}
			}}
		/>
	);
}
