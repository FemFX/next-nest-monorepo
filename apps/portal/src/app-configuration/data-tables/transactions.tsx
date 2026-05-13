'use client';

import { cn } from '@manage-easy/cn';
import {
	Column,
	DataTable,
	DataTableProps,
	useDataTableContext,
} from '@manage-easy/data-table';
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

import { useCallback, useEffect, useMemo, useState } from 'react';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ArrowRight, Eye, TrashBin } from '@gravity-ui/icons';
import { Divider, Icon, Tooltip } from '@gravity-ui/uikit';
import { declineWord } from '@manage-easy/decline-word';

const DeleteTransactionDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-transaction').then(
		(e) => e.DeleteTransactionDialog,
	),
);

export function TransactionsDataTable({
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

	const columns = useMemo<Column<TransactionEntity>[]>(
		() => [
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
				field: 'amount',
				headerName: 'Сумма',
				// width: 150,
				cellRenderer: ({ data }: { data: TransactionEntity }) => (
					<span
						className={cn(
							data.type === 'Income'
								? 'text-green-500'
								: data.type === 'Transfer'
									? 'text-blue-500'
									: 'text-red-500',
							'font-bold',
						)}
					>
						{data.type === 'Transfer'
							? '±'
							: data.type === 'Income'
								? '+'
								: '-'}
						{formatPrice(data.amount)}
					</span>
				),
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
					if (data.type === 'Transfer' && data.toAccount && data.fromAccount) {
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
		],
		[],
	);

	const onRowDoubleClicked = useCallback<
		NonNullable<DataTableProps<TransactionEntity>['onRowDoubleClicked']>
	>(
		(event) => {
			if (event.data) {
				router.push(routes.financeOperation(event.data.id));
			}
		},
		[router.push],
	);

	const getRowId = useCallback<
		NonNullable<DataTableProps<TransactionEntity>['getRowId']>
	>((row) => row.data.id.toString(), []);

	return (
		<DataTable
			gridId={projectId ? 'project-transactions' : 'transactions'}
			getRowId={getRowId}
			data={data ?? []}
			loading={isLoading}
			columns={columns}
			footerSlot={<TransactionsDataTableFooter />}
			onRowDoubleClicked={onRowDoubleClicked}
			bulkActions="external"
			actions={(row) => [
				{
					text: 'Открыть',
					action: () => router.push(routes.financeOperation(row.id)),
					iconStart: <Icon data={Eye} size={15} />,
				},
				{
					text: 'Удалить',
					action: () =>
						NiceModal.show(DeleteTransactionDialog, {
							transactionId: row.id,
						}),
					iconStart: <Icon data={TrashBin} size={15} />,
					theme: 'danger' as const,
				},
			]}
		/>
	);
}

export function TransactionsDataTableFooter() {
	const { selectedRows, gridRef } = useDataTableContext<TransactionEntity>();
	const [filteredData, setFilteredData] = useState<TransactionEntity[]>([]);

	useEffect(() => {
		const onFilterChanged = () => {
			const rows: TransactionEntity[] = [];
			gridRef.current?.api?.forEachNodeAfterFilter((node) => {
				if (node.data) {
					rows.push(node.data);
				}
			});
			setFilteredData(rows);
		};

		gridRef.current?.api?.addEventListener('filterChanged', onFilterChanged);
		onFilterChanged();

		return () => {
			gridRef.current?.api?.removeEventListener(
				'filterChanged',
				onFilterChanged,
			);
		};
	}, [gridRef.current?.api]);

	const { income, outcome } = useMemo(() => {
		return (
			(selectedRows.length === 0 ? filteredData : selectedRows).reduce(
				(acc, transaction) => {
					if (transaction.type === TransactionType.Income) {
						acc.income += transaction.amount;
					} else if (transaction.type === TransactionType.Outcome) {
						acc.outcome += transaction.amount;
					}
					return acc;
				},
				{ income: 0, outcome: 0 },
			) ?? { income: 0, outcome: 0 }
		);
	}, [filteredData, selectedRows]);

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
