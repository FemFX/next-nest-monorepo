'use client';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Eye } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	DataTable,
	DeadlineColumn,
	EmptyColumnSymbol,
} from '@manage-easy/data-table';
import { PlanPaymentEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';

const CreateTransactionOnPlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-cash-flow').then(
		(e) => e.CreateCashFlowModal,
	),
);

export function MutualSettlementsDataTable({
	projectId,
}: { projectId?: number }) {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [view] = useMutualSettlementsQueryState();

	// const { data, isLoading } = useGetMutualSettlements({
	// 	view: view as MutualSettlementsView,
	// 	projectId,
	// });

	const isLoading = false;
	// biome-ignore lint: reason
	const data = [] as any[];

	return (
		<DataTable
			gridId={projectId ? 'project-mutual-settlements' : 'mutual-settlements'}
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
					text: 'Оплатить',
					action: () =>
						NiceModal.show(CreateTransactionOnPlanPaymentModal, {
							planPaymentId: row.id,
							onSuccess: async () => {
								// await queryClient.invalidateQueries({
								// 	queryKey: getMutualSettlementsQueryKey({
								// 		view: view as MutualSettlementsView,
								// 	}),
								// });
							},
						}),
				},
			]}
			columns={[
				{
					colId: 'type',
					headerName: 'Тип',
					hide: view !== 'client' && view !== 'suppliers',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => {
						if (view === 'client') {
							return data.projectAgreementId ? 'Доп. соглашение' : 'Договор';
						}
						if (view === 'suppliers') {
							return 'Заказ';
						}

						return EmptyColumnSymbol;
					},
				},
				{
					field: 'date',
					headerName: 'Дата',
					filter: 'agDateColumnFilter',
					// width: 150,
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => (
						<DeadlineColumn
							deadline={data.date}
							limit={2}
							isCompleted={data.isPaid}
						/>
					),
				},
				{
					field: 'title',
					headerName: 'Название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					colId: 'paidAmount',
					headerName: 'Сумма',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => {
						const isDeadlineCloseOrOverdue = (
							date?: Date | string | number | null,
						) => {
							if (!date) return false;

							const today = new Date();
							const deadline = typeof date === 'string' ? new Date(date) : date;

							const diff = Math.ceil(
								(new Date(deadline).getTime() - today.getTime()) /
									(1000 * 60 * 60 * 24),
							);
							return diff <= 1 || today > deadline;
						};

						const paidAmount = data.paidAmount || 0;
						const totalAmount = data.amount || 0;
						const isOverdue = isDeadlineCloseOrOverdue(data.date);

						return (
							<div
								className={cn({
									'text-red-500': isOverdue && paidAmount !== totalAmount,
								})}
							>
								{formatPrice(paidAmount)} / {formatPrice(totalAmount)}
							</div>
						);
					},
				},
				{
					colId: 'project',
					headerName: 'Проект',
					hide: !!projectId,
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => (
						<Link href={routes.constructionProject(data.projectId as number)}>
							{data.projectTitle}
						</Link>
					),
				},
			]}
			onRowDoubleClicked={async (event) => {
				if (event.data) {
					router.push(routes.planPayment(event.data.id));
					// await NiceModal.show(OrderModal, {
					// 	orderId: event.data.id,
					// 	projectId,
					// });
				}
			}}
		/>
	);
}
export const useMutualSettlementsQueryState = () => {
	return useQueryState(
		'view',
		parseAsStringEnum(['subcontractors', 'client', 'suppliers'])
			.withDefault('subcontractors')
			.withOptions({
				shallow: false,
			}),
	);
};
