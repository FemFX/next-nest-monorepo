'use client';

import { CreatePlanPaymentSimpleButton } from '@/app-configuration/create-buttons/create-plan-payment-simple-button';
import { CreatePlanPaymentModal } from '@/app-configuration/modals/create-plan-payment';
import dayjs from '@/lib/dayjs';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import {
	LayoutSplitColumns,
	Link as LinkIcon,
	Plus,
	TrashBin,
} from '@gravity-ui/icons';
import { Table, useTable } from '@gravity-ui/table';
import { ExpandedState, Row } from '@gravity-ui/table/tanstack';
import {
	ArrowToggle,
	Button,
	DropdownMenu,
	Icon,
	Text,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { DeadlineColumn } from '@manage-easy/data-table';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { PlanPaymentType, TransactionType } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useState } from 'react';
import { CreateButton } from '../ui/create-button';

const DeletePlanPaymentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-plan-payment').then(
		(e) => e.DeletePlanPaymentDialog,
	),
);
const SplitPlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/split-plan-payment').then(
		(e) => e.SplitPlanPaymentModal,
	),
);
const EditPlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/edit-plan-payment').then(
		(e) => e.EditPlanPaymentModal,
	),
);

const CreateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-cash-flow').then(
		(e) => e.CreateCashFlowModal,
	),
);

export function PlanPaymentsSimpleTable({
	orderId,
	amount,
	title,
}: {
	amount: number;
	orderId?: number;
	title: string;
}) {
	return (
		<>
			<div className="flex w-full justify-between px-[24px]">
				<Text variant="subheader-2">Этапы оплаты</Text>
				<CreatePlanPaymentSimpleButton
					size="m"
					orderId={orderId}
					amount={amount}
					title={title}
				/>
			</div>
			<div className="px-[24px]">
				<PlanPaymentsTableInner orderId={orderId} />
			</div>
		</>
	);
}
export function PlanPaymentsTable({
	workActId,
	architecturalProjectId,
	projectId,
}: {
	workActId?: number;
	architecturalProjectId?: number;
	projectId?: number;
}) {
	return (
		<>
			<div className="flex w-full justify-between px-[24px]">
				<Text variant="subheader-2">Финансы</Text>
				<div className="flex gap-3">
					<DropdownMenu
						items={[
							{
								action: () =>
									NiceModal.show(CreatePlanPaymentModal, {
										projectId,
										workActId,
										architecturalProjectId,
										type: PlanPaymentType.Outcome,
									}),
								text: 'План',
							},
							{
								action: () =>
									NiceModal.show(CreateCashFlowModal, {
										workActId,
										architecturalProjectId,
										projectId,
										type: TransactionType.Outcome,
									}),
								text: 'Факт',
							},
						]}
						switcherWrapperClassName="w-full!"
						renderSwitcher={({ onClick }) => {
							return (
								<CreateButton size="m" onClick={onClick}>
									Расход
								</CreateButton>
							);
						}}
					/>

					<DropdownMenu
						items={[
							{
								action: () =>
									NiceModal.show(CreatePlanPaymentModal, {
										workActId,
										architecturalProjectId,
										projectId,
										type: PlanPaymentType.Income,
									}),
								text: 'План',
							},
							{
								action: () =>
									NiceModal.show(CreateCashFlowModal, {
										workActId,
										architecturalProjectId,
										projectId,
										type: TransactionType.Income,
									}),
								text: 'Факт',
							},
						]}
						renderSwitcher={({ onClick }) => {
							return (
								<CreateButton size="m" onClick={onClick}>
									Поступление
								</CreateButton>
							);
						}}
					/>
				</div>
			</div>
			<div className="px-[24px]">
				<PlanPaymentsTableInner
					projectId={projectId}
					workActId={workActId}
					architecturalProjectId={architecturalProjectId}
				/>
			</div>
		</>
	);
}

type Item = {
	id: number;
	title: string;
	amount: number;
	itemType: 'plan' | 'fact';
	isPaid: boolean;
	paidAmount: number;
	date: Date;
	subRows?: Item[];
};

export function PlanPaymentsTableInner({
	orderId,
	projectId,
	workActId,
	architecturalProjectId,
}: {
	orderId?: number;
	projectId?: number;
	workActId?: number;
	architecturalProjectId?: number;
}) {
	const { data } = useGetPlanPayments(
		{
			orderId,
			projectId,
			workActId,
			architecturalProjectId,
		},
		{
			query: {
				select: (data) =>
					data.map(
						(planPayment) =>
							({
								id: planPayment.id,
								title: planPayment.title,
								amount: planPayment.amount,
								paidAmount: planPayment.paidAmount,
								itemType: 'plan' as const,
								isPaid: planPayment.isPaid,
								date: planPayment.date,
								subRows: planPayment.cashFlows.map(
									(cashFlow) =>
										({
											id: cashFlow.id,
											title: cashFlow.comment,
											amount: cashFlow.amount,
											itemType: 'fact' as const,
											date: cashFlow.createdAt,
										}) as Item,
								),
							}) as Item,
					),
			},
		},
	);

	const [expanded, setExpanded] = useState<ExpandedState>({});
	const table = useTable({
		columns: [
			{
				id: 'expander',
				header: '',
				size: 35,
				cell: ({ row }) =>
					row.getCanExpand() ? (
						<div className="flex items-center justify-center">
							<Button
								className="size-[32px]! flex items-center justify-center"
								size="s"
								type="button"
								view="flat-secondary"
								onClick={row.getToggleExpandedHandler()}
							>
								<ArrowToggle
									direction={row.getIsExpanded() ? 'bottom' : 'right'}
								/>
							</Button>
						</div>
					) : null,
			},
			{
				id: 'date',
				header: 'Дата оплаты',
				cell: ({ row }) =>
					row.original.itemType === 'plan' ? (
						<DeadlineColumn
							limit={2}
							isCompleted={row.original.isPaid}
							deadline={row.original.date}
						/>
					) : (
						formatDateDefault(row.original.date)
					),
			},
			{
				accessorKey: 'title',
				header: 'Название',
				cell: ({ row }) => row.original.title,
			},
			// {
			// 	id: "progress",
			// 	header: "Прогресс",
			// 	cell: ({ row }) => {
			// 		const progress = (row.original.paidAmount / row.original.amount) * 100 || 0;
			// 		return (

			// 			<div className="flex w-full items-center justify-start gap-2 pt-[18px]">
			// 			<Progress className='w-full max-w-[80px]' value={progress} />

			// 		</div>

			// 		);
			// 	},
			// },
			{
				id: 'amount',
				header: 'Сумма',
				cell: ({ row }) => {
					const now = dayjs().startOf('day');
					const daysLeft = dayjs(row.original.date).diff(now, 'day');
					return row.original.itemType === 'plan' ? (
						<span
							className={cn('font-bold', {
								'text-green-500': row.original.isPaid,
								'text-red-500': daysLeft <= 2,
							})}
						>
							{formatPrice(row.original.amount)} /
							{formatPrice(row.original.paidAmount)}
						</span>
					) : (
						<span className={cn('font-bold')}>
							{formatPrice(row.original.amount)}
						</span>
					);
				},
			},
			{
				id: 'balance',
				header: 'Сальдо',
				cell: ({ row }) => {
					return row.original.itemType === 'plan' ? (
						<span
							className={cn('font-bold', {
								'text-red-500': row.original.paidAmount < row.original.amount,
							})}
						>
							{formatPrice(row.original.paidAmount - row.original.amount)}
						</span>
					) : (
						<span className="font-bold">
							{formatPrice(row.original.amount)}
						</span>
					);
				},
			},
			{
				size: 50,
				id: 'actions',
				header: '',
				cell: ({ row }) => (
					<DropdownMenu
						items={[
							{
								text: 'Добавить ДДС',
								action: () =>
									NiceModal.show(CreateCashFlowModal, {
										planPaymentId: row.original.id,
										orderId,
										workActId,
										architecturalProjectId,
									}),
								iconStart: <Icon data={Plus} size={16} className="mr-1.5" />,
							},
							{
								text: 'Открыть',
								// action: () =>
								// 	window.open(`/finances/plan-payments/${data.id}`),
								action: () =>
									NiceModal.show(EditPlanPaymentModal, {
										paymentId: row.original.id,
									}),
								iconStart: (
									<Icon data={LinkIcon} size={16} className="mr-1.5" />
								),
							},
							{
								action: () =>
									NiceModal.show(SplitPlanPaymentModal, {
										paymentId: row.original.id,
										amount: row.original.amount,
										orderId,
										projectId,
										workActId,
										architecturalProjectId,
									}),
								text: 'Разделить',
								iconStart: (
									<Icon
										data={LayoutSplitColumns}
										size={16}
										className="mr-1.5"
									/>
								),
							},
							// {
							// 	action: () =>
							// 		NiceModal.show(UpdatePlanPaymentModal, {
							// 			paymentId: data.id,
							// 		}),
							// 	text: 'Редактировать',
							// 	iconStart: (
							// 		<Icon data={Pencil} size={16} className="mr-1.5" />
							// 	),
							// },
							{
								action: () =>
									NiceModal.show(DeletePlanPaymentDialog, {
										paymentId: row.original.id,
									}),
								text: 'Удалить',
								theme: 'danger' as const,
								iconStart: (
									<Icon data={TrashBin} size={16} className="mr-1.5" />
								),
							},
						]}
					/>
				),
			},
		],
		data: data ?? [],
		enableExpanding: true,
		getSubRows: (item) => ('subRows' in item ? item.subRows : []),
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});
	const getGroupTitle = (row: Row<Item>) => row.getValue<string>('title');

	return (
		<div className="overflow-y-scroll rounded-[12px] bg-white">
			<Table
				stickyHeader
				headerCellClassName="content-center! align-middle!"
				cellClassName="content-center! align-middle!"
				headerClassName="h-[40px]!"
				rowClassName="h-[40px]!"
				table={table}
				className="w-full"
				getGroupTitle={getGroupTitle}
			/>
		</div>
	);
}
