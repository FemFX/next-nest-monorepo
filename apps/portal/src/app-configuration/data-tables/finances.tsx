'use client';

import { cn } from '@manage-easy/cn';
import { DataTable, useDataTableContext } from '@manage-easy/data-table';
import { DateColumn } from '@manage-easy/data-table';
import { useGetTransactions } from '@manage-easy/sdk/hooks/transactions';
import {
	FinancialAccountType,
	TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useRouter } from 'next/navigation';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';

import { useMemo } from 'react';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowRight, Eye, Pencil, Scissors, TrashBin } from '@gravity-ui/icons';
import { Divider, Icon, Popover, Tooltip } from '@gravity-ui/uikit';
import { declineWord } from '@manage-easy/decline-word';
import { Show } from '@manage-easy/gravity-ui-extended';

const UpdateTransactionModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-transaction').then(
		(e) => e.UpdateTransactionModal,
	),
);
const DeleteTransactionDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-transaction').then(
		(e) => e.DeleteTransactionDialog,
	),
);

export function FinancesDataTable({
	projectId,
	architecturalProjectId,
	planPaymentId,
	financialAccountId,
	financialAccountType,
}: {
	projectId?: number;
	architecturalProjectId?: number;
	planPaymentId?: number;
	financialAccountId?: number;
	financialAccountType?: FinancialAccountType;
}) {
	const { data, isLoading } = useGetTransactions({
		projectId,
		architecturalProjectId,
		planPaymentId,
		financialAccountId,
		financialAccountType,
	});
	const router = useRouter();

	return (
		<DataTable
			gridId={
				projectId
					? 'project-transactions'
					: architecturalProjectId
						? 'architectural-project-transactions'
						: 'transactions'
			}
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			columns={[
				{
					field: 'date',
					headerName: 'Дата',
					cellRenderer: DateColumn,
					filter: 'agDateColumnFilter',
				},
				// {
				// 	field: 'title',
				// 	headerName: 'Операция',
				// 	getQuickFilterText: ({ value }) => value,
				// },
				{
					colId: 'amount',
					headerName: 'Сумма',
					// width: 150,
					cellRenderer: ({ data }: { data: TransactionEntity }) => {
						const amount = data.cashFlows
							.filter((item) => {
								if (projectId && item.projectId === projectId) {
									return true;
								}
								if (
									architecturalProjectId &&
									item.architecturalProjectId === architecturalProjectId
								) {
									return true;
								}
								if (planPaymentId && item.planPaymentId === planPaymentId) {
									return true;
								}
							})
							.reduce((sum, cf) => sum + cf.amount, 0);
						const showIcon = Math.abs(amount) < Math.abs(data.amount);
						return (
							<span
								className={cn(
									data.type === 'Income'
										? 'text-green-500'
										: data.type === 'Transfer'
											? 'text-blue-500'
											: 'text-red-500',
									'flex items-center gap-1 font-bold',
								)}
							>
								<Show when={showIcon}>
									<Popover
										className="max-w-[200px] p-3 text-center"
										content="Операция является частью более крупной операции"
									>
										<Icon
											className="g-help-mark cursor-pointer! text-black"
											data={Scissors}
										/>
									</Popover>
								</Show>
								{data.type === 'Transfer' ? '±' : ''}
								{formatPrice(data.type === 'Outcome' ? -1 * amount : amount)}
							</span>
						);
					},
				},
				{
					field: 'comment',
					headerName: 'Комментарий',
					// width: 300,
					getQuickFilterText: ({ value }) => value,
				},
				{
					colId: 'account',
					headerName: 'Счет',
					cellRenderer: ({ data }: { data: TransactionEntity }) => {
						if (data.type === 'Outcome') {
							return data.fromAccount ? (
								<Link href={routes.financeAccount(data.fromAccount.id)}>
									{data.fromAccount.title}
								</Link>
							) : undefined;
						}
						if (data.type === 'Income') {
							return data.toAccount ? (
								<Link href={routes.financeAccount(data.toAccount.id)}>
									{data.toAccount.title}
								</Link>
							) : undefined;
						}
						if (
							data.type === 'Transfer' &&
							data.toAccount &&
							data.fromAccount
						) {
							return (
								<span className="flex items-center gap-2">
									<Link href={routes.financeAccount(data.fromAccount.id)}>
										{data.fromAccount.title}
									</Link>
									<Icon data={ArrowRight} />
									<Link href={routes.financeAccount(data.toAccount.id)}>
										{data.toAccount.title}
									</Link>
								</span>
							);
						}
					},
					// width: 250,
				},
				{
					field: 'counterparty.title',
					headerName: 'Контрагент',
					cellRenderer: ({ data }: { data: TransactionEntity }) =>
						data.counterparty ? (
							<Link href={routes.counterparty(data.counterparty.id)}>
								{data.counterparty.title}
							</Link>
						) : undefined,
					// width: 280,
				},
				{
					field: 'cashFlows',
					headerName: 'ДДС',
					// width: 200,
					cellRenderer: ({ data }: { data: TransactionEntity }) => {
						const cashFlows = data.cashFlows;
						const hasMultipleCategories = cashFlows.length > 1;

						return (
							<Tooltip
								content={
									hasMultipleCategories ? (
										<div className="flex flex-col gap-1.5">
											{cashFlows.map((cashFlow) => (
												<div key={cashFlow.articleId ?? '-'}>
													<span>
														{cashFlow.article?.title || 'Не распределенный'}
													</span>
													: {formatPrice(cashFlow.amount)}
												</div>
											))}
										</div>
									) : null
								}
							>
								<span>
									{hasMultipleCategories
										? `(${cashFlows.length} ${declineWord(cashFlows.length, {
												base: 'стат',
												one: 'ья',
												two: 'ьи',
												five: 'ей',
											})})`
										: cashFlows[0]?.article?.title || 'Без категории'}
								</span>
							</Tooltip>
						);
					},
				},
				...defaultMetaColumns,
			]}
			// bulkActions={[]}
			footerSlot={
				<TransactionsDataTableFooter
					planPaymentId={planPaymentId}
					projectId={projectId}
					architecturalProjectId={architecturalProjectId}
					transactions={data ?? []}
				/>
			}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.financeOperation(row.id)),
				},
				{
					text: 'Редактировать',
					iconStart: <Icon data={Pencil} size={15} />,
					action: () =>
						NiceModal.show(UpdateTransactionModal, {
							transactionId: row.id,
						}),
				},
				{
					text: 'Удалить',
					action: () =>
						NiceModal.show(DeleteTransactionDialog, {
							transactionId: row.id,
							projectId,
							architecturalProjectId,
						}),
					iconStart: <Icon data={TrashBin} size={15} />,
					theme: 'danger' as const,
				},
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.financeOperation(event.data.id));
				}
			}}
		/>
	);
}

export function TransactionsDataTableFooter({
	transactions,
	architecturalProjectId,
	projectId,
	planPaymentId,
}: {
	transactions: TransactionEntity[];
	projectId?: number;
	architecturalProjectId?: number;
	planPaymentId?: number;
}) {
	const { selectedRows } = useDataTableContext<TransactionEntity>();

	const { income, outcome } = useMemo(() => {
		return (
			(selectedRows.length === 0 ? transactions : selectedRows).reduce(
				(acc, transaction) => {
					const amount = transaction.cashFlows
						.filter((item) => {
							if (projectId && item.projectId === projectId) {
								return true;
							}
							if (
								architecturalProjectId &&
								item.architecturalProjectId === architecturalProjectId
							) {
								return true;
							}
							if (planPaymentId && item.planPaymentId === planPaymentId) {
								return true;
							}
						})
						.reduce((sum, cf) => sum + cf.amount, 0);
					if (transaction.type === TransactionType.Income) {
						acc.income += amount;
					} else if (transaction.type === TransactionType.Outcome) {
						acc.outcome += amount;
					}
					return acc;
				},
				{ income: 0, outcome: 0 },
			) ?? { income: 0, outcome: 0 }
		);
	}, [
		transactions,
		selectedRows,
		architecturalProjectId,
		projectId,
		planPaymentId,
	]);

	return (
		<div className="flex gap-2">
			<Divider orientation="vertical" />
			<div className="whitespace-pre">
				Поступление —&nbsp;
				<span className="font-bold text-green-500">{formatPrice(income)}</span>
			</div>
			<Divider orientation="vertical" />
			<div className="whitespace-pre">
				Расход —&nbsp;
				<span className="font-bold text-red-500">{formatPrice(outcome)}</span>
			</div>
			<Divider orientation="vertical" />
			<div className="whitespace-pre">
				Сальдо —&nbsp;
				<span
					className={cn('font-bold', {
						'text-green-500': income > outcome,
						'text-red-500': income < outcome,
					})}
				>
					{formatPrice(income - outcome)}
				</span>
			</div>
		</div>
	);
}
