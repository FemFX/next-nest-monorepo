'use client';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { errorToast, successToast } from '@/lib/toaster';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Label } from '@gravity-ui/uikit';
import { DataTable, DateColumn } from '@manage-easy/data-table';
import { useGetSupplyOrders } from '@manage-easy/sdk/hooks/supplyOrders';
import { SupplyOrderEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { SupplyOrderStatusLabel } from '../labels/supply-order-status';

const OrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/supply-order-details').then(
		(e) => e.OrderModal,
	),
);
const UpdateSupplyOrderStatusDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/update-supply-order-status').then(
		(e) => e.UpdateSupplyOrderStatusDialog,
	),
);

export function SupplyOrdersDataTable({
	projectId,
	isCommon,
}: { projectId?: number; isCommon?: boolean }) {
	const { data, isLoading } = useGetSupplyOrders({ projectId });

	return (
		<DataTable
			gridId={projectId ? 'project-supply-orders' : 'supply-orders'}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			// actions={(row) => [
			// 	{
			// 		text: 'Открыт',
			// 		action: () =>
			// 			NiceModal.show(UpdateSupplyOrderStatusDialog, {
			// 				status: SupplyOrderStatus.InProgress,
			// 				orderId: row.id,
			// 			}),
			// 		hidden:
			// 			row.status === SupplyOrderStatus.InProgress ||
			// 			row.status === SupplyOrderStatus.Done,
			// 	},
			// 	{
			// 		text: 'В доставке',
			// 		action: () =>
			// 			NiceModal.show(UpdateSupplyOrderStatusDialog, {
			// 				status: SupplyOrderStatus.InDelivery,
			// 				orderId: row.id,
			// 			}),
			// 		hidden:
			// 			row.status === SupplyOrderStatus.InDelivery ||
			// 			row.status === SupplyOrderStatus.Done ||
			// 			!row.deliveryDate,
			// 	},
			// 	{
			// 		text: 'В производстве',
			// 		action: () =>
			// 			NiceModal.show(UpdateSupplyOrderStatusDialog, {
			// 				status: SupplyOrderStatus.InProduction,
			// 				orderId: row.id,
			// 			}),
			// 		hidden:
			// 			row.status === SupplyOrderStatus.InProduction ||
			// 			row.status === SupplyOrderStatus.Done,
			// 	},
			// 	{
			// 		text: 'Выполнен',
			// 		action: () =>
			// 			NiceModal.show(UpdateSupplyOrderStatusDialog, {
			// 				status: SupplyOrderStatus.Done,
			// 				orderId: row.id,
			// 			}),
			// 		hidden:
			// 			row.status === SupplyOrderStatus.InProgress ||
			// 			row.status === SupplyOrderStatus.Done,
			// 	},
			// ]}
			data={data ?? []}
			columns={[
				{
					field: 'id' as const,
					headerName: '#',
					width: 60,
					filter: false,
					pinned: 'left',
				},
				{
					colId: 'project',
					headerName: 'Проект',
					cellRenderer: ({ data }: { data: SupplyOrderEntity }) => (
						<Link href={routes.constructionProject(data.projectId)}>
							{data.projectTitle}
						</Link>
					),
					hide: !!projectId,
				},
				{ field: 'title', headerName: 'Название' },
				{
					colId: 'status',
					headerName: 'Статус',
					cellRenderer: ({ data }: { data: SupplyOrderEntity }) => (
						<SupplyOrderStatusLabel value={data.status} />
					),
					width: 150,
				},
				{ field: 'deliveryDate', headerName: 'Дата доставки' },
				{
					field: 'supplierTitle',
					headerName: 'Поставщик',
					cellRenderer: ({ data }: { data: SupplyOrderEntity }) =>
						data.supplierTitle && data.supplierId ? (
							<Link href={routes.counterparty(data.supplierId)}>
								{data.supplierTitle}
							</Link>
						) : undefined,
				},
				// {
				// 	colId: 'resources',
				// 	headerName: 'Выполнен',
				// 	cellRenderer: ({ data }: { data: SupplyOrderEntity }) => {
				// 		const total = data.resources.reduce(
				// 			(acc, resource) => {
				// 				acc.orderedQuantity += resource.orderedQuantity;
				// 				acc.quantity += resource.quantity;
				// 				return acc;
				// 			},
				// 			{ orderedQuantity: 0, quantity: 0 },
				// 		);
				// 		const percentage =
				// 			total.quantity > 0
				// 				? (total.orderedQuantity / total.quantity) * 100
				// 				: 0;
				//
				// 		return <span>{percentage.toFixed(2)} %</span>;
				// 	},
				// },
				// {
				// 	colId: 'acceptances',
				// 	headerName: 'Принято/Всего',
				// 	cellRenderer: ({ data }: { data: SupplyOrderEntity }) => {
				// 		return (
				// 			<span>
				// 				{
				// 					data.acceptances.filter(
				// 						(a) => a.status === ResourceAcceptanceStatus.Accepted,
				// 					).length
				// 				}
				// 				&nbsp; / {data.acceptances.length}
				// 			</span>
				// 		);
				// 	},
				// },
				{
					colId: 'paymentStatus',
					headerName: 'Статус оплаты',
					// width: 180,
					cellRenderer: ({
						data: { planPayments },
					}: { data: SupplyOrderEntity }) => {
						if (planPayments.length === 0) {
							return <Label theme="success">Не требует</Label>;
						}
						if (planPayments.every((e) => e.isPaid)) {
							return <Label theme="success">Оплачено</Label>;
						}

						const total = planPayments.reduce(
							(acc, payment) => acc + payment.amount,
							0,
						);
						const paid = planPayments.reduce(
							(acc, payment) => acc + payment.paidAmount,
							0,
						);

						return (
							<Label>
								{formatPrice(paid)} / {formatPrice(total)}
							</Label>
						);
					},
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
					await NiceModal.show(OrderModal, {
						orderId: event.data.id,
						orderTitle: event.data.title,
						projectId: projectId || event.data.projectId,
					});
				}
			}}
		/>
	);
}

export function copySupplyOrderToClipboard(order: SupplyOrderEntity): void {
	const orderDetails = [
		`Название: ${order.title}`,
		`Примечание: ${order.comment || 'N/A'}`,
		`Дедлайн доставки: ${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'N/A'}`,
		// `Ресурсы: ${order.resources.map((resource) => resource.title).join(', ') || 'N/A'}`,
	];

	const formattedOrderDetails = orderDetails.join('\n');

	navigator.clipboard
		.writeText(formattedOrderDetails)
		.then(() => {
			successToast('supply-order-copy-success', 'Успех');
		})
		.catch((err) => {
			errorToast('supply-order-copy-error', 'Что-то пошло не так');
			console.error('Failed to copy: ', err);
		});
}
