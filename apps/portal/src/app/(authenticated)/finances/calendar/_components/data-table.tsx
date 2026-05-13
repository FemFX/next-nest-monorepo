'use client';

import { planPaymentTypeMapper } from '@/app-configuration/mappers/plan-payment-type';
import { Link } from '@/components/ui/link';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Plus } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { PlanPaymentEntity } from '@manage-easy/sdk/types';

const CreateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-cash-flow').then(
		(e) => e.CreateCashFlowModal,
	),
);

const OrderModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/supply-order-details').then(
			(e) => e.OrderModal,
		),
	{ ssr: false },
);
const WorkActModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/work-act-details').then(
			(e) => e.WorkActModal,
		),
	{ ssr: false },
);

export const PlanPaymentDataTable = () => {
	const { data, isLoading } = useGetPlanPayments();
	return (
		<DataTable
			// className="h-[650px]!"
			gridId="plan-payment"
			loading={isLoading}
			data={data ?? []}
			actions={(row) => [
				{
					text: 'Добавить ДДС',
					// hidden: !ability.can('update', 'UnitMeasure'),
					iconStart: <Icon data={Plus} size={15} />,
					action: () =>
						NiceModal.show(CreateCashFlowModal, { planPaymentId: row.id }),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Название',
					getQuickFilterText: ({ value }) => value,
				},
				{
					colId: 'type',
					headerName: 'Тип',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) =>
						planPaymentTypeMapper[data.type],
				},
				{
					colId: 'group',
					headerName: 'Группа',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => {
						if (data.architecturalProjectId) {
							return (
								<Link
									href={routes.architecturalProject(
										data.architecturalProjectId,
									)}
								>
									{data.architecturalProjectTitle}
								</Link>
							);
						}
						if (data.projectId) {
							return (
								<Link href={routes.constructionProject(data.projectId)}>
									{data.projectTitle}
								</Link>
							);
						}
					},
				},
				{
					colId: 'relation',
					headerName: 'Связь',
					cellRenderer: ({ data }: { data: PlanPaymentEntity }) => {
						if (data.architecturalProjectContractId) {
							return (
								<Link
									href={routes.architecturalProjectContract(
										data.architecturalProjectContractId,
									)}
								>
									Договор на оказание услуг проектирования
								</Link>
							);
						}
						if (data.projectContractId) {
							return (
								<Link
									href={routes.constructionProjectContract(
										data.projectContractId,
									)}
								>
									Договор подряда
								</Link>
							);
						}
						if (data.projectId && data.projectAgreementId) {
							return (
								<Link
									href={routes.constructionProjectAgreement(
										data.projectId,
										data.projectAgreementId,
									)}
								>
									{data.projectAgreementTitle}
								</Link>
							);
						}
						if (data.supplyOrderId) {
							return (
								<LinkButton
									onClick={() =>
										NiceModal.show(OrderModal, {
											orderId: data.supplyOrderId as number,
										})
									}
									href="#"
								>
									{data.orderTitle}
								</LinkButton>
							);
						}
						if (data.workActId) {
							return (
								<LinkButton
									onClick={() =>
										NiceModal.show(WorkActModal, {
											actId: data.workActId as number,
										})
									}
									href="#"
								>
									{data.workActTitle}
								</LinkButton>
							);
						}
					},
				},
				{
					field: 'amount',
					headerName: 'Сумма',
				},
				{
					field: 'paidAmount',
					headerName: 'Оплаченная сумма',
				},
				{
					field: 'accountTitle',
					headerName: 'Счет',
				},
				{
					field: 'counterparty.title',
					headerName: 'Контрагент',
				},
				{
					field: 'articleTitle',
					headerName: 'Статья',
				},
			]}
			// gridOptions={{
			// 	onRowDoubleClicked: async (event) => {
			// 		await NiceModal.show(UpdateLabelModal, { initial: event.data });
			// 	},
			// }}
		/>
	);
};
