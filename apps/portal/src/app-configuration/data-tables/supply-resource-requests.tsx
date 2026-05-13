'use client';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Label, LabelProps, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';
import {
	GetProjectResourcesResponse,
	ProjectResourceEntity,
} from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { ResourceTypeLabel } from '../labels/resource-type';

// const JoinResourceRequestsDialog = dynamicComponent(() =>
// 	import('@/app-configuration/modals/join-resource-requests').then(
// 		(e) => e.JoinResourceRequestsDialog,
// 	),
// );
const CreateSupplyOrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-supply-order').then(
		(e) => e.CreateSupplyOrderModal,
	),
);
const DeleteResourceRequestsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-resource-request').then(
		(e) => e.DeleteResourceRequestsModal,
	),
);
// const RequestModal = dynamicComponent(() =>
// 	import('@/app-configuration/modals/resource-request-details').then(
// 		(e) => e.RequestModal,
// 	),
// );
const OrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/supply-order-details').then(
		(e) => e.OrderModal,
	),
);
const ResourceRequestBatchesModal = dynamicComponent(() =>
	import('@/app-configuration/modals/resource-request-batches').then(
		(e) => e.ResourceRequestBatchesModal,
	),
);

type Item = GetProjectResourcesResponse[number];

export function SupplyResourceRequestsDataTable() {
	const { data, isLoading } = useGetProjectResources();

	return (
		<DataTable
			gridId="supply-resource-requests"
			getRowId={(row) => row.data.id.toString()}
			loading={isLoading}
			data={data ?? []}
			columns={[
				{
					field: 'projectTitle',
					headerName: 'Проект',
					cellRenderer: ({ data }: { data: Item }) => (
						<Link href={routes.constructionProject(data.projectId)}>
							{data.projectTitle}
						</Link>
					),
				},
				{
					field: 'workTitle',
					headerName: 'Работа',
				},
				{
					// pinned: 'left',
					field: 'title',
					headerName: 'Название',
					cellRenderer: ({ data }: { data: Item }) => (
						<div className="flex items-center gap-3">
							<ResourceTypeLabel size="xs" value={data.type} short />
							<Link href={routes.resource(data.resourceId)}>
								{data.title}&nbsp;
							</Link>
							{/*{row.original?.batchNumber && (*/}
							{/*	<BatchLabel*/}
							{/*		resources={(resources ?? []).filter(*/}
							{/*			(item) => item.resourceId === row.original.resourceId,*/}
							{/*		)}*/}
							{/*		batchNumber={row.original.batchNumber}*/}
							{/*	/>*/}
							{/*)}*/}
						</div>
					),
				},
				{
					field: 'neededAt',
					headerName: 'Потребуется к',
					cellRenderer: ({ data }: { data: Item }) =>
						data.neededAt ? formatDateDefault(data.neededAt) : undefined,
				},
				{
					colId: 'quantity',
					headerName: 'Объем',
					children: [
						{
							field: 'orderedVolume',
							headerName: 'В пути',
							width: 110,
							cellRenderer: ({ data }: { data: Item }) =>
								`${(data.orderedVolume ?? 0).toFixed(2)}${data.unitMeasure ? ` ${data.unitMeasure.alias}` : ''}`,
						},
						{
							field: 'deliveredVolume',
							headerName: 'Привезено',
							width: 150,
							cellRenderer: ({ data }: { data: Item }) =>
								`${(data.deliveredVolume ?? 0).toFixed(2)} / ${(data.actualVolume ?? 0).toFixed(2)}${data.unitMeasure ? ` ${data.unitMeasure.alias}` : ''}`,
						},
					],
				},
				// {
				// 	field: 'actualUnitPrice',
				// 	headerName: 'Цена, ед.',
				// 	cellRenderer: ({ data }: { data: Item }) =>
				// 		`${formatPrice(data.actualUnitPrice)} / ${data.unitMeasure?.alias}`,
				// },
				// {
				// 	colId: 'amount',
				// 	headerName: 'Сумма',
				// 	children: [
				// 		{
				// 			field: 'planAmount',
				// 			headerName: 'План',
				// 			cellRenderer: ({ data }: { data: Item }) =>
				// 				formatPrice(data.planAmount),
				// 		},
				// 		{
				// 			field: 'orderedAmount',
				// 			headerName: 'Факт',
				// 			cellRenderer: ({ data }: { data: Item }) =>
				// 				`${formatPrice(data.orderedAmount)} / ${formatPrice(data.actualAmount)}`,
				// 		},
				// 	],
				// },
				{
					field: 'isOverhead',
					headerName: 'По бюджету?',
					cellRenderer: ({ data }: { data: Item }) => (
						<ResourcePlannedLabel value={!data.isOverhead} />
					),
				},
				{
					colId: 'isOrder',
					headerName: 'Заказан?',
					cellRenderer: ({ data }: { data: Item }) => {
						if (data.orderIds && data.orderIds.length > 0) {
							return (
								<div className="flex items-center gap-3">
									{data.orderIds.map((orderId) => (
										<OrderLabel key={orderId} orderId={orderId} />
									))}
								</div>
							);
						}
						return EmptyColumnSymbol;
					},
				},
			]}
			actions={(row) => [
				{
					text: 'Создать заказ',
					action: () =>
						NiceModal.show(CreateSupplyOrderModal, {
							projectId: row.projectId,
							initialResources: [
								{ ...row, actualVolume: row.actualVolume - row.orderedVolume },
							],
							resources: (
								data?.filter((e) => e.projectId === row.projectId) ?? []
							).filter((r) => r.actualVolume - r.orderedVolume > 0),
						}),
				},
				{
					text: 'Удалить',
					action: () =>
						NiceModal.show(DeleteResourceRequestsModal, {
							ids: [row.id],
						}),
					hidden: !row.isOverhead,
				},
			]}
			bulkActions={(selectedRows) => {
				const hasUniqueProject = selectedRows.every(
					(row) => row.projectId === selectedRows[0]?.projectId,
				);

				return [
					// ...(uniqueIds.size > 1 || ids.length === 1 || hasOrderId
					// 	? []
					// 	: [
					// 			{
					// 				id: 'join',
					// 				dropdown: {
					// 					item: {
					// 						text: 'Объединить',
					// 						action: () =>
					// 							NiceModal.show(JoinResourceRequestsDialog, {
					// 								ids,
					// 								onSuccess: () => setSelected({}),
					// 							}),
					// 					},
					// 				},
					// 				button: {
					// 					props: {
					// 						children: 'Объединить',
					// 						onClick: () =>
					// 							NiceModal.show(JoinResourceRequestsDialog, {
					// 								ids,
					// 								onSuccess: () => setSelected({}),
					// 							}),
					// 					},
					// 				},
					// 			},
					// 		]),
					{
						id: 'create-order',
						text: 'Создать заказ',
						action: async () => {
							const selectedProjectId = selectedRows[0]?.projectId;
							if (selectedProjectId) {
								await NiceModal.show(CreateSupplyOrderModal, {
									initialResources: selectedRows.map((row) => ({
										...row,
										actualVolume: row.actualVolume - row.orderedAmount,
									})),
									resources: (
										data?.filter((r) => r.projectId === selectedProjectId) ?? []
									)
										.filter((r) => r.actualVolume - r.orderedVolume > 0)
										.map((r) => ({
											...r,
											actualVolume: r.actualVolume - r.orderedVolume,
										})),
									projectId: selectedProjectId,
								});
							}
						},
						hidden: !hasUniqueProject,
					},
					{
						id: 'delete',
						text: 'Удалить',
						action: () =>
							NiceModal.show(DeleteResourceRequestsModal, {
								ids: selectedRows.map((row) => row.id),
							}),
						hidden: selectedRows.some(
							(row) =>
								(row.orderIds && row.orderIds.length > 0) || !row.isOverhead,
						),
					},
				];
			}}
		/>
	);
}

export function ResourcePlannedLabel({
	value,
	className,
	size = 's',
	...props
}: Omit<LabelProps, 'theme' | 'value' | 'children' | 'size'> & {
	value: boolean;
	size?: 'xs' | 's' | 'm';
}) {
	return (
		<Label size="s" className={cn('rounded-[16px]!', className)} {...props}>
			{value ? 'Плановый' : 'Внеплановый'}
		</Label>
	);
}

export function OrderLabel({
	orderId,
	projectId,
}: { projectId?: number; orderId: number }) {
	return (
		<Tooltip content="Информация о заказе" openDelay={0}>
			<Label
				className="cursor-pointer! rounded-[16px]!"
				size="s"
				theme="info"
				interactive
				onClick={() =>
					NiceModal.show(OrderModal, {
						orderId,
						projectId,
					})
				}
			>
				Заказ №{orderId}
			</Label>
		</Tooltip>
	);
}

export function BatchLabel({
	batchNumber,
	resources,
}: { resources: ProjectResourceEntity[]; batchNumber: number }) {
	return (
		<Tooltip
			content="Нажмите для просмотра информации о всех партиях"
			openDelay={0}
		>
			<button
				type="button"
				onClick={() =>
					NiceModal.show(ResourceRequestBatchesModal, {
						data: resources,
					})
				}
			>
				<Label className="rounded-[16px]!" size="xs">
					Партия ({batchNumber})
				</Label>
			</button>
		</Tooltip>
	);
}
