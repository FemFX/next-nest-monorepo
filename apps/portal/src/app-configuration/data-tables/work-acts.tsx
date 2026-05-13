'use client';

import NiceModal from '@ebay/nice-modal-react';
import { DataTable } from '@manage-easy/data-table';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { TrashBin } from '@gravity-ui/icons';
import { Icon, Label } from '@gravity-ui/uikit';
import { useGetWorkActs } from '@manage-easy/sdk/hooks/workActs';
import { WorkActEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { workActStatusMapper } from '../mappers/work-act-status';

const WorkActModal = dynamicComponent(() =>
	import('@/app-configuration/modals/work-act-details').then(
		(e) => e.WorkActModal,
	),
);
const DeleteWorkActDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-work-act').then(
		(e) => e.DeleteWorkActDialog,
	),
);

export function WorkActsDataTable({ projectId }: { projectId?: number }) {
	const { data, isLoading } = useGetWorkActs({ projectId });

	return (
		<DataTable
			gridId="work-acts"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					action: () =>
						NiceModal.show(DeleteWorkActDialog, {
							actId: row.id,
						}),
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={16} className="mr-1.5" />,
				},
			]}
			columns={[
				{
					colId: 'project',
					headerName: 'Проект',
					cellRenderer: ({ data }: { data: WorkActEntity }) => (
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
					cellRenderer: ({ data }: { data: WorkActEntity }) =>
						workActStatusMapper[data.status],
				},
				{
					field: 'date',
					headerName: 'Дата',
					cellRenderer: ({ data }: { data: WorkActEntity }) =>
						data.date ? formatDateDefault(data.date) : undefined,
				},
				{
					colId: 'items',
					headerName: 'Потребностей в акте',
					cellRenderer: ({ data }: { data: WorkActEntity }) =>
						data.items.length,
				},
				// {
				// 	colId: 'resources',
				// 	headerName: 'Выполнен',
				// 	cellRenderer: ({ data }: { data: WorkActEntity }) => {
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
				// 	cellRenderer: ({ data }: { data: WorkActEntity }) => {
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
					width: 180,
					cellRenderer: ({
						data: { planPayments },
					}: { data: WorkActEntity }) => {
						const totalStages = planPayments.length;
						const paidStages = planPayments.reduce(
							(acc, stage) => acc + (stage.isPaid ? 1 : 0),
							0,
						);
						return totalStages === paidStages ? (
							<Label theme="success">Оплачено</Label>
						) : (
							<Label>
								{paidStages} / {totalStages}
							</Label>
						);
					},
				},

				...defaultMetaColumns,
			]}
			onRowDoubleClicked={async (event) => {
				if (event.data) {
					await NiceModal.show(WorkActModal, {
						actId: event.data.id,
						projectId: projectId || event.data.projectId,
					});
				}
			}}
		/>
	);
}
