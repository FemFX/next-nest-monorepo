'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable, DateColumn } from '@manage-easy/data-table';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import {
	type PlanPaymentEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useRouter } from 'next/navigation';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { TransactionTypeLabel } from '../labels/transaction-type';

const DeletePlanPaymentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-plan-payment').then(
		(e) => e.DeletePlanPaymentDialog,
	),
);

export function PlanPaymentsDataTable({
	projectAgreementId,
}: {
	projectAgreementId?: number;
}) {
	const { data, isLoading } = useGetPlanPayments({
		projectAgreementId,
	});

	const router = useRouter();

	return (
		<DataTable
			gridId="plan-payments"
			loading={isLoading}
			data={data ?? []}
			getRowId={(row) => row.data.id.toString()}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.planPayment(row.id)),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					// hidden: !ability.can('delete', 'PlantPayment'),
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeletePlanPaymentDialog, { paymentId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'amount',
					headerName: 'Сумма',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) =>
						formatPrice(data.amount),
				},
				{
					field: 'paidAmount',
					headerName: 'Оплаченная сумма',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) =>
						formatPrice(data.paidAmount),
				},
				{
					field: 'date',
					headerName: 'Дата',
					cellRenderer: DateColumn,
					filter: 'agDateColumnFilter',
				},
				{
					field: 'type',
					headerName: 'Тип',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => (
						<TransactionTypeLabel
							value={
								data.type === 'Income'
									? TransactionType.Income
									: TransactionType.Outcome
							}
						/>
					),
				},
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.planPayment(event.data.id));
				}
			}}
		/>
	);
}
