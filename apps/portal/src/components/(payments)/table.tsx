'use client';
import { EmptyScreen } from '@/components/ui/empty-screen';
import dayjs from '@/lib/dayjs';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Calendar, Check, CircleCheck, Ellipsis } from '@gravity-ui/icons';
import { Detail } from '@gravity-ui/illustrations';
import {
	ExpandedState,
	createColumnHelper,
	flexRender,
	getCoreRowModel,
	getExpandedRowModel,
	getSortedRowModel,
	useReactTable,
} from '@gravity-ui/table/tanstack';
import {
	ActionTooltip,
	ArrowToggle,
	Button,
	DropdownMenu,
	Icon,
	Progress,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { getPaymentStagesQueryKey } from '@manage-easy/sdk/hooks/paymentStages';
import { PaymentStageEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo, useState } from 'react';

const CreateTransactionModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-transaction').then(
			(e) => e.CreateTransactionModal,
		),
	{ ssr: false },
);
const DeleteCashFlowDialog = dynamicComponent(
	() =>
		import('@/app-configuration/modals/delete-cash-flow').then(
			(e) => e.DeleteCashFlowDialog,
		),
	{ ssr: false },
);
const DeletePaymentStageDialog = dynamicComponent(
	() =>
		import('@/app-configuration/modals/delete-payment-stage').then(
			(e) => e.DeletePaymentStageDialog,
		),
	{ ssr: false },
);
const UpdatePaymentStageModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-payment-stage').then(
		(e) => e.UpdatePaymentStageModal,
	),
);
const UpdateCashFlowModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-cash-flow').then(
		(e) => e.UpdateCashFlowModal,
	),
);

export type PaymentData = {
	id: string;
	realId: number;
	title: string;
	itemType: 'payment-stage' | 'cash-flow';
	type: 'План' | 'Факт';
	amount: number;
	paidAmount?: number;
	date: string;
	planPaymentId?: number;
	transactionId?: number;
	subRows?: PaymentData[];
};

const columnHelper = createColumnHelper<PaymentData>();

export function PaymentsTable({
	data,
	projectId,
	architecturalProjectId,
	counterpartyId,
	description,
	className,
	showFooter,
}: {
	data: PaymentData[];
	projectId?: number;
	architecturalProjectId?: number;
	counterpartyId?: number;
	description?: string;
	className?: string;
	showFooter?: boolean;
}) {
	const queryClient = useQueryClient();
	const [expanded, setExpanded] = useState<ExpandedState>({});

	const totalPlan = data.reduce((sum, p) => sum + p.amount, 0);

	const cashFlowTransactionIds = new Set<number>();
	for (const item of data) {
		if (item.itemType === 'payment-stage' && item.subRows) {
			for (const subRow of item.subRows) {
				if (subRow.itemType === 'cash-flow' && subRow.transactionId) {
					cashFlowTransactionIds.add(subRow.transactionId);
				}
			}
		}
	}

	const allFactItems = data.flatMap((item) => {
		if (item.itemType === 'payment-stage') {
			return item.subRows || [];
		}

		return [];
	});

	// Рассчитываем итоговую сумму
	const totalFact = allFactItems.reduce((sum, p) => {
		if (p.itemType === 'cash-flow') {
			return sum + p.amount;
		}

		return sum + (p.type === 'Факт' ? p.amount : (p.paidAmount ?? 0));
	}, 0);

	//
	const excepted = data.reduce((s, p) => s + p.amount, 0);
	const real = data.reduce(
		(c, p) => c + (p.type === 'План' ? (p.paidAmount ?? 0) : p.amount),
		0,
	);
	const completionRate =
		excepted === 0 ? 100 : Math.round((real / excepted) * 100);

	const columns = useMemo(
		() => [
			// Дата платежа
			columnHelper.accessor('date', {
				header: 'Дата',
				size: 100,
				cell: ({ row, getValue }) => {
					const canExpand = row.getCanExpand();
					const toggleExpand = row.getToggleExpandedHandler();
					const isExpanded = row.getIsExpanded();

					return (
						<div
							className="flex items-center gap-2"
							style={{ paddingLeft: row.depth === 1 || !canExpand ? 40 : 0 }}
						>
							{canExpand && (
								<Button size="s" view="flat-secondary" onClick={toggleExpand}>
									<ArrowToggle direction={isExpanded ? 'bottom' : 'right'} />
								</Button>
							)}
							{row.original.date
								? dayjs(row.original.date, 'DD.MM.YYYY').format('DD.MM.YYYY')
								: 'Без даты'}
						</div>
					);
				},
			}),
			// Название платежа
			columnHelper.accessor('title', {
				header: 'Платеж',
				cell: ({ row, getValue }) => (
					<ActionTooltip
						title={row.original.type === 'План' ? 'Плановый' : 'Фактический'}
						placement="left"
					>
						<div className="flex items-center gap-2">
							<Icon
								className={
									row.original.type === 'План'
										? 'text-blue-600'
										: 'text-green-600'
								}
								data={row.original.type === 'План' ? Calendar : CircleCheck}
							/>
							<span className="font-medium text-gray-900">{getValue()}</span>
						</div>
					</ActionTooltip>
				),
			}),
			// Сумма платежа
			columnHelper.accessor('amount', {
				header: 'Сумма (план)',
				cell: ({ getValue }) => {
					const value = getValue();
					const color = value >= 0 ? 'text-green-600' : 'text-red-600';
					const sign = value >= 0 ? '+' : '';

					return (
						<span className={`font-semibold ${color}`}>
							{sign}
							{value.toLocaleString()} ₽
						</span>
					);
				},
			}),
			// Оплачено
			columnHelper.accessor('paidAmount', {
				header: 'Оплачено (факт)',
				cell: ({ row }) => {
					if (row.original.type === 'Факт') return '-';

					const paid = row.original.paidAmount || 0;
					const total = row.original.amount;

					if (paid === total) {
						return <Icon data={Check} className="text-green-600" />;
					}

					const percentage =
						total === 0 ? 0 : Math.min((paid / total) * 100, 100);

					return (
						<span
							className={cn('font-medium', {
								'text-red-600': percentage < 50,
								'text-yellow-600': percentage >= 50,
								'text-green-600': percentage >= 75,
							})}
						>
							{formatPrice(paid)}
						</span>
					);
				},
			}),
			// Прогресс
			columnHelper.display({
				id: 'progress',
				header: 'Прогресс',
				cell: ({ row }) => {
					const paid = row.original.paidAmount || 0;
					const total = row.original.amount;
					const percentage =
						total === 0 ? 0 : Math.min((paid / total) * 100, 100);

					return (
						<Progress
							size="s"
							value={row.original.type === 'Факт' ? 100 : percentage}
							theme="success"
							colorStops={[
								{ theme: 'danger', stop: 25 },
								{ theme: 'warning', stop: 50 },
								{ theme: 'info', stop: 75 },
								{ theme: 'success', stop: 100 },
							]}
							className="!ml-0 w-[120px]"
						/>
					);
				},
			}),
			// Действия
			columnHelper.display({
				id: 'actions',
				header: '',
				cell: ({ row }) => (
					<DropdownMenu
						items={[
							{
								text: 'Новое поступление',
								action: () => {
									if (row.original.itemType === 'payment-stage') {
										NiceModal.show(CreateTransactionModal, {
											amount: row.original.amount,
											date: row.original.date,
											paymentStageId: row.original.realId,
											projectId,
											architecturalProjectId,
											counterpartyId,
											type: 'income',
											onSuccess: async () => {
												if (projectId) {
													await queryClient.invalidateQueries({
														queryKey: getPaymentStagesQueryKey({ projectId }),
													});
												}
												if (architecturalProjectId) {
													await queryClient.invalidateQueries({
														queryKey: getPaymentStagesQueryKey({
															architecturalProjectId,
														}),
													});
												}
											},
										});
									}
								},
								hidden: row.original.itemType === 'cash-flow',
							},
							{
								text: 'Редактировать',
								hidden: row.original.itemType === 'cash-flow',
								action: () => {
									if (row.original.itemType === 'cash-flow') {
										return NiceModal.show(UpdateCashFlowModal, {
											cashFlowId: row.original.realId,
											amount: row.original.amount,
										});
									}
									if (row.original.itemType === 'payment-stage') {
										return NiceModal.show(UpdatePaymentStageModal, {
											paymentId: row.original.realId,
										});
									}
								},
							},
							{
								text: 'Удалить',
								action: () => {
									if (row.original.itemType === 'cash-flow') {
										return NiceModal.show(DeleteCashFlowDialog, {
											cashFlowId: row.original.realId,
										});
									}
									if (row.original.itemType === 'payment-stage') {
										return NiceModal.show(DeletePaymentStageDialog, {
											paymentId: row.original.realId,
										});
									}
								},
							},
						]}
						popupProps={{ placement: 'left-start' }}
						renderSwitcher={(props) => (
							<Button view="flat-secondary" {...props}>
								<Icon data={Ellipsis} />
							</Button>
						)}
					/>
				),
			}),
		],
		[projectId, architecturalProjectId, queryClient, counterpartyId],
	);

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
		getSortedRowModel: getSortedRowModel(),
		state: {
			expanded,
			// sorting: [
			// 	{
			// 		desc: true,
			// 		id: 'date',
			// 	},
			// ],
		},
		onExpandedChange: setExpanded,
		getSubRows: (item) => item.subRows,
		enableExpanding: true,
	});
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	const rowModel = useMemo(() => table.getRowModel(), [table, data]);

	return (
		<div className={cn('w-full overflow-auto rounded-lg bg-white', className)}>
			<table className="w-full border-collapse">
				<thead className="sticky top-0">
					{table.getHeaderGroups().map((headerGroup) => (
						<tr key={headerGroup.id} className="border-b-1 border-black/10">
							{headerGroup.headers.map((header) => (
								<th
									key={header.id}
									className={cn(
										'px-4 py-2 text-left text-[13px] font-semibold text-gray-700',
										{
											'pl-14': header.id === 'date',
										},
									)}
								>
									{flexRender(
										header.column.columnDef.header,
										header.getContext(),
									)}
								</th>
							))}
						</tr>
					))}
				</thead>
				{rowModel.rows.length === 0 ? (
					<tbody>
						<tr>
							<td colSpan={6}>
								<EmptyScreen
									action={null}
									borderNone
									className="size-full!"
									description={description}
									title="Пока что здесь ничего нет"
								>
									<Detail />
								</EmptyScreen>
							</td>
						</tr>
					</tbody>
				) : (
					<tbody>
						{rowModel.rows.map((row) => (
							<>
								<tr
									key={row.id}
									className={cn('border-b border-gray-200', {
										'bg-gray-100': row.getCanExpand(),
									})}
								>
									{row.getVisibleCells().map((cell) => (
										<td key={cell.id} className="px-4 py-2 text-[13px]">
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</td>
									))}
								</tr>
								{row.getCanExpand() &&
									row.getIsExpanded() &&
									row.subRows.map((subRow) => (
										<tr
											key={row.id}
											className={cn('border-b border-gray-200', {
												'bg-gray-100': subRow.getCanExpand(),
											})}
										>
											{subRow.getVisibleCells().map((cell) => (
												<td key={cell.id} className="px-4 py-2 text-[13px]">
													{flexRender(
														cell.column.columnDef.cell,
														cell.getContext(),
													)}
												</td>
											))}
										</tr>
									))}
							</>
						))}
					</tbody>
				)}
				<tfoot className="sticky bottom-0 shadow-sm">
					<tr className="border-t-1 border-black/10">
						<td className="whitespace-nowrap px-4 py-2 text-[13px] font-bold">
							Итого: {formatPrice(totalFact)}
						</td>
						<td />
						<td
							className={cn('px-4 py-2 text-[13px] font-bold ', {
								'text-green-600': totalPlan > 0,
								'text-red-600': totalPlan < 0,
							})}
						>
							{totalPlan > 0 && '+'}
							{formatPrice(totalPlan)}
						</td>
						<td
							className={cn('px-4 py-2 text-[13px] font-bold ', {
								'text-green-600': totalFact > 0,
								'text-red-600': totalFact < 0,
							})}
						>
							{totalFact > 0 && '+'}
							{formatPrice(totalFact)}
						</td>
						<td className="px-4 py-2 text-[13px]">
							<Progress
								value={completionRate}
								size="s"
								theme="success"
								className="!ml-0 w-[120px]"
							/>
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
export function transformPayments<T extends PaymentStageEntity>(data: T[]) {
	return data.map((item) => ({
		amount: item.amount,
		paidAmount: item.paidAmount,
		date: item.date ? formatDateDefault(item.date) : '',
		id: `payment-stage-${item.id}`,
		realId: item.id,
		itemType: 'payment-stage',
		title: item.title,
		type: 'План',
		subRows: item.cashFlows.map((cashFlow, index) => ({
			amount: cashFlow.amount,
			date: formatDateDefault(cashFlow.createdAt),
			id: `payment-stage-${item.id}-${cashFlow.id}`,
			itemType: 'cash-flow',
			type: 'Факт',
			title: `${item.title} часть ${index + 1}`,
			realId: cashFlow.id,
			paidAmount: cashFlow.amount,
			planPaymentId: cashFlow.planPaymentId,
			transactionId: cashFlow.transactionId,
		})) as PaymentData[],
	})) as PaymentData[];
}
