'use client';

import dayjs from '@/lib/dayjs';
import { settings } from '@gravity-ui/chartkit';
import {
	HighchartsPlugin,
	HighchartsWidgetData,
} from '@gravity-ui/chartkit/highcharts';
import { RangeDatePicker } from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import { Select } from '@gravity-ui/uikit';
import {
	useGetFinancialAccounts,
	useGetFinancialAccountsOptions,
} from '@manage-easy/sdk/hooks/financialAccounts';
import { useGetTransactions } from '@manage-easy/sdk/hooks/transactions';
import {
	FinancialAccountEntity,
	TransactionEntity,
} from '@manage-easy/sdk/types';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

settings.set({ plugins: [HighchartsPlugin], lang: 'ru' });

const ChartKit = dynamic(() => import('@gravity-ui/chartkit'), {
	ssr: false,
});

interface MockedBalanceData {
	date: string; // формат 'YYYY-MM-DD'
	accountId: string;
	startBalance: number;
	endBalance: number;
}

const getConfig = (
	period: string[],
	increaseData: number[],
	decreaseData: number[],
	balanceData: number[],
): HighchartsWidgetData => ({
	data: {
		graphs: [
			{
				type: 'column',
				title: 'Остаток на конец увеличился',
				data: increaseData,
				color: '#35d3ac',
			},
			{
				type: 'column',
				title: 'Остаток на конец уменьшился',
				data: decreaseData,
				color: '#ff7188',
			},
			{
				type: 'column',
				title: 'Остаток',
				data: balanceData,
				color: '#3761e9',
			},
		],
	},
	config: {},
	libraryConfig: {
		chart: { type: 'column', zoomType: 'xy' },
		xAxis: { title: { text: null }, categories: period },
		yAxis: {
			title: { text: null },
			labels: {
				formatter: (ctx) => `${(Number(ctx.value) / 1_000_000).toFixed()}M`,
			},
		},
		legend: { align: 'center', verticalAlign: 'bottom' },
		plotOptions: {
			column: {
				stacking: 'normal',
				dataGrouping: {
					enabled: false,
				},
				maxPointWidth: 50,
			},
			series: {
				dataGrouping: {
					enabled: false,
				},
				dataLabels: {
					allowOverlap: false,
				},
			},
		},
	},
});

function groupBalances(
	data: MockedBalanceData[],
	grouping: 'month' | 'quarter',
): {
	period: string; // 'YYYY-MM' или 'YYYY-Qn'
	startBalance: number;
	endBalance: number;
}[] {
	const resultMap = new Map<
		string,
		{ startBalance: number; endBalance: number }
	>();

	for (const item of data) {
		const dt = dayjs(item.date);
		const year = dt.year();
		const month = dt.month();

		let key = '';
		if (grouping === 'month') {
			key = dt.format('YYYY-MM');
		} else {
			const quarter = Math.floor(month / 3) + 1;
			key = `${year}-Q${quarter}`;
		}

		const existing = resultMap.get(key);
		if (!existing) {
			resultMap.set(key, {
				startBalance: item.startBalance,
				endBalance: item.endBalance,
			});
		} else {
			resultMap.set(key, {
				startBalance: existing.startBalance + item.startBalance,
				endBalance: existing.endBalance + item.endBalance,
			});
		}
	}

	const grouped = Array.from(resultMap.entries()).map(([period, vals]) => ({
		period,
		startBalance: vals.startBalance,
		endBalance: vals.endBalance,
	}));

	grouped.sort((a, b) => {
		const [aYear, aTail] = a.period.split('-');
		const [bYear, bTail] = b.period.split('-');
		const ya = Number(aYear);
		const yb = Number(bYear);
		if (ya !== yb) return ya - yb;

		if (grouping === 'month') {
			return Number(aTail) - Number(bTail);
		}
		const aq = aTail.replace('Q', '');
		const bq = bTail.replace('Q', '');
		return Number(aq) - Number(bq);
	});

	return grouped;
}

const getPeriodFromRange = (
	startDate: Date,
	endDate: Date,
	grouping: 'month' | 'quarter',
): string[] => {
	const periods: string[] = [];
	let current = dayjs(startDate);
	const end = dayjs(endDate);

	while (current.isBefore(end) || current.isSame(end, 'day')) {
		if (grouping === 'month') {
			periods.push(current.format('YYYY-MM'));
			current = current.add(1, 'month');
		} else {
			const quarter = Math.floor(current.month() / 3) + 1;
			periods.push(`${current.year()}-Q${quarter}`);
			current = current.add(3, 'month');
		}
	}

	return periods;
};

async function loadData(
	startDate: Date,
	endDate: Date,
	selectedAccounts: string[],
	grouping: 'month' | 'quarter',
	accounts: FinancialAccountEntity[],
	transactions: TransactionEntity[],
): Promise<HighchartsWidgetData> {
	const allData = getMonthlyBalances(
		accounts ?? [],
		transactions ?? [],
		startDate,
		endDate,
	).flatMap((a) => a.balances);

	const filtered = allData.filter((item) => {
		const d = dayjs(item.date);
		return (
			d.isBetween(dayjs(startDate), dayjs(endDate), 'day', '[]') &&
			selectedAccounts.includes(item.accountId)
		);
	});

	const period = getPeriodFromRange(startDate, endDate, grouping);
	if (filtered.length === 0) {
		return getConfig(
			period,
			period.map((_) => 0),
			period.map((_) => 0),
			period.map((_) => 0),
		);
	}

	const grouped = groupBalances(filtered, grouping);

	const increaseData: number[] = [];
	const decreaseData: number[] = [];
	const balanceData: number[] = [];

	for (const p of period) {
		const data = grouped.find((g) => g.period === p);
		if (data) {
			const change = data.endBalance - data.startBalance;
			increaseData.push(change > 0 ? Math.abs(change) : 0);
			decreaseData.push(change < 0 ? Math.abs(change) : 0);
			balanceData.push(change > 0 ? data.endBalance - change : data.endBalance);
		} else {
			increaseData.push(0);
			decreaseData.push(0);
			balanceData.push(0);
		}
	}

	return getConfig(period, increaseData, decreaseData, balanceData);
}

const currentYear = new Date().getFullYear();
const defaultStartDate = new Date(currentYear, 0, 1);
const defaultEndDate = new Date(currentYear, 11, 31);
const defaultPeriod = getPeriodFromRange(
	defaultStartDate,
	defaultEndDate,
	'month',
);

const getMonthlyBalances = (
	accounts: FinancialAccountEntity[],
	transactions: TransactionEntity[],
	startDate: Date,
	endDate: Date,
) => {
	return accounts.map((account) => {
		const { initialBalance, id } = account;

		let currentBalance = initialBalance;

		const initialTransactions = transactions.filter((transaction) =>
			dayjs(transaction.date).isBefore(startDate, 'day'),
		);

		const incomeTotalBeforeStart = initialTransactions
			.filter((transaction) => transaction.toAccountId === account.id)
			.reduce((acc, transaction) => acc + transaction.amount, 0);

		const outcomeTotalBeforeStart = initialTransactions
			.filter((transaction) => transaction.fromAccountId === account.id)
			.reduce((acc, transaction) => acc + transaction.amount, 0);

		currentBalance += incomeTotalBeforeStart - outcomeTotalBeforeStart;

		const balancesPerMonth: {
			date: string;
			accountId: string;
			endBalance: number;
			startBalance: number;
			change: number;
		}[] = [];

		const parsedStartDate = dayjs(startDate);
		const parsedEndDate = dayjs(endDate);

		let currentMonth = parsedStartDate.startOf('month');
		let previousMonthBalance = currentBalance;

		while (
			currentMonth.isBefore(parsedEndDate) ||
			currentMonth.isSame(parsedEndDate, 'month')
		) {
			// Если месяц после текущего, устанавливаем startBalance и endBalance в 0
			let startBalance = previousMonthBalance;
			let endBalance = currentBalance;

			if (currentMonth.isAfter(dayjs(), 'month')) {
				startBalance = 0;
				endBalance = 0;
			} else {
				const monthlyTransactions = transactions.filter((transaction) =>
					dayjs(transaction.date).isSame(currentMonth, 'month'),
				);

				const incomeTotal = monthlyTransactions
					.filter((transaction) => transaction.toAccountId === account.id)
					.reduce((acc, transaction) => acc + transaction.amount, 0);

				const outcomeTotal = monthlyTransactions
					.filter((transaction) => transaction.fromAccountId === account.id)
					.reduce((acc, transaction) => acc + transaction.amount, 0);

				currentBalance += incomeTotal - outcomeTotal;
				endBalance = currentBalance;
			}

			const change = endBalance - startBalance;

			balancesPerMonth.push({
				date: currentMonth.format('YYYY-MM-DD'),
				accountId: account.id.toString(),
				startBalance: startBalance,
				endBalance: endBalance,
				change: change,
			});

			previousMonthBalance = currentBalance;

			currentMonth = currentMonth.add(1, 'month');
		}

		return {
			accountId: id,
			balances: balancesPerMonth,
		};
	});
};

export function FinancialAccountBalancesWidgetChart() {
	const { data: options } = useGetFinancialAccountsOptions();
	const { data: accounts } = useGetFinancialAccounts();
	const { data: transactions } = useGetTransactions();

	const [startDate, setStartDate] = useState(defaultStartDate);
	const [endDate, setEndDate] = useState(defaultEndDate);
	const [grouping, setGrouping] = useState<'month' | 'quarter'>('month');

	const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);

	const [chartData, setChartData] = useState<HighchartsWidgetData>(
		getConfig(
			defaultPeriod,
			defaultPeriod.map(() => 0),
			defaultPeriod.map(() => 0),
			defaultPeriod.map(() => 0),
		),
	);

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (options && selectedAccounts.length === 0) {
			setSelectedAccounts(options.map((opt) => opt.value));
		}
	}, [options]);

	useEffect(() => {
		if (!accounts || !transactions) return;
		const fetchData = async () => {
			const data = await loadData(
				startDate,
				endDate,
				selectedAccounts,
				grouping,
				accounts,
				transactions,
			);
			setChartData(data);
		};
		fetchData();
	}, [startDate, endDate, grouping, selectedAccounts, accounts, transactions]);

	const allSelected = selectedAccounts.length === options?.length;

	return (
		<div className="flex h-full w-full flex-col">
			<div className="mb-4 flex gap-2">
				<RangeDatePicker
					size="l"
					label="Период: "
					format="MM/YYYY"
					value={{
						start: dateTime({ input: startDate }),
						end: dateTime({ input: endDate }),
					}}
					onUpdate={(e) => {
						if (e?.start && e.end) {
							setStartDate(e.start.toDate());
							setEndDate(e.end.toDate());
						}
					}}
				/>
				<Select
					size="l"
					label="Группировка:"
					value={[grouping]}
					onUpdate={(value) => {
						setGrouping(value[0] as 'month' | 'quarter');
					}}
					options={[
						{ value: 'month', content: 'По месяцам' },
						{ value: 'quarter', content: 'По кварталам' },
					]}
				/>
				<Select
					size="l"
					label="Счета: "
					// label={`Счета: ${allSelected ? 'Все' : ''}`}
					multiple
					value={selectedAccounts}
					onUpdate={(value) => {
						setSelectedAccounts(value);
					}}
					renderControl={({ triggerProps, ref }) => {
						const selectedLabels = options
							?.filter((opt) => selectedAccounts.includes(opt.value))
							.map((opt) => opt.content)
							.join(', ');
						return (
							<div // @ts-ignore
								ref={ref}
								className="g-select h-[36px]!"
							>
								<div className="g-select-control g-select-control_size_l g-select-control_pin_round-round g-select-control_has-value h-[36px]!">
									<button
										className="g-select-control__button g-select-control__button_size_l g-select-control__button_view_normal g-select-control__button_pin_round-round"
										type="button"
										aria-haspopup="listbox"
										{...triggerProps}
									>
										<span className="g-select-control__label">Счета:</span>
										{allSelected ? 'Все' : selectedLabels}
									</button>
								</div>
							</div>
						);
					}}
					options={[...(options ?? [])]}
				/>
			</div>

			{chartData && <ChartKit type="highcharts" data={chartData} />}
		</div>
	);
}
