'use client';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { TrashBin } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { DataTable, DateColumn } from '@manage-easy/data-table';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetSupplyRequests } from '@manage-easy/sdk/hooks/supplyRequests';
import { SupplyRequestEntity } from '@manage-easy/sdk/types';
import { SupplyRequestStatusLabel } from '../labels/supply-request-status';

const SupplyRequestModal = dynamicComponent(() =>
	import('@/app-configuration/modals/supply-request-details').then(
		(e) => e.SupplyRequestModal,
	),
);
const DeleteSupplyRequestDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-supply-request').then(
		(e) => e.DeleteSupplyRequestDialog,
	),
);

export function SupplyRequestsDataTable({
	projectId,
	isCommon,
}: { projectId?: number; isCommon?: boolean }) {
	const { data, isLoading } = useGetSupplyRequests({ projectId });

	return (
		<DataTable
			gridId={projectId ? 'project-supply-requests' : 'supply-requests'}
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'UnitMeasure'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteSupplyRequestDialog, { requestId: row.id }),
				},
			]}
			columns={[
				{
					field: 'id' as const,
					headerName: '#',
					width: 60,
					filter: false,
					pinned: 'left',
				},
				{
					colId: 'clientAndForeman',
					headerName: 'Проект | Прораб',
					cellRenderer: ({ data }: { data: SupplyRequestEntity }) => {
						return (
							<Text className="flex gap-1">
								<Link href={routes.constructionProject(data.projectId)}>
									{data.projectTitle}
								</Link>
								<Show when={data.foreman}>
									|
									{data.foreman && (
										<Link href={routes.user(data.foreman.userId)}>
											{data.foreman.user.displayName}
										</Link>
									)}
								</Show>
							</Text>
						);
					},
				},
				{
					field: 'status',
					headerName: 'Статус',
					cellRenderer: ({ data }: { data: SupplyRequestEntity }) => (
						<SupplyRequestStatusLabel value={data.status} />
					),
					width: 190,
				},
				{
					field: 'deadline',
					headerName: 'Дедлайн',
					cellRenderer: DateColumn,
					maxWidth: 150,
				},
				{
					field: 'deliveryDate',
					headerName: 'Дата доставки',
					cellRenderer: DateColumn,
					maxWidth: 175,
				},
				...(projectId
					? []
					: [
							{
								colId: 'project',
								headerName: 'Проект',
								cellRenderer: ({ data }: { data: SupplyRequestEntity }) => {
									return (
										<Link href={routes.constructionProject(data.projectId)}>
											{data.projectTitle}
										</Link>
									);
								},
								maxWidth: 200,
							},
						]),

				{
					field: 'createdAt',
					headerName: 'Дата создания',
					cellRenderer: DateColumn,
					maxWidth: 175,
				},
				{
					field: 'acceptedAt',
					headerName: 'Принято в работу в',
					cellRenderer: DateColumn,
					maxWidth: 175,
				},
				{
					field: 'createdAt' as const,
					headerName: 'Создан',
					cellRenderer: DateColumn,
					filter: 'agDateColumnFilter',
					width: 120,
				},
				{
					field: 'updatedAt' as const,
					headerName: 'Обновлен',
					cellRenderer: DateColumn,
					filter: 'agDateColumnFilter',
					width: 130,
				},
			]}
			onRowDoubleClicked={async (event) => {
				if (event.data) {
					await NiceModal.show(SupplyRequestModal, {
						requestId: event.data.id,
					});
				}
			}}
		/>
	);
}
