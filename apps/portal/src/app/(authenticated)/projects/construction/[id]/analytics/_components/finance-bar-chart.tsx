'use client';

import { FinancesCollectionWrapper } from '@/app-configuration/collection-wrappers/finances-collection-wrapper';
import { resourceTypeMapper } from '@/app-configuration/mappers/resource-type';
import { ChartContainer } from '@/components/ui/chart';
import { cn } from '@manage-easy/cn';
import { useGetCashFlows } from '@manage-easy/sdk/hooks/cashFlows';
import { useGetProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';
import { useGetTransactions } from '@manage-easy/sdk/hooks/transactions';
import {
	ProjectWorkEntity,
	ResourceType,
	TransactionCategory,
	TransactionType,
} from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { useMemo } from 'react';
import {
	Bar,
	BarChart,
	CartesianGrid,
	Legend,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

type ArticleData = {
	months: Record<string, number>;
	monthsProj: Record<string, number>;
	monthsAny: Record<string, number>;
	total: number;
	totalProj: number;
	totalAny: number;
	allocated: number;
};

type Totals = {
	months: Record<string, number>;
	total: number;
	allocated: number;
};

const COLORS = [
	'#0088FE',
	'#004A8F',
	'#00C49F',
	'#008A6E',
	'#FFBB28',
	'#CC8800',
];

const chartConfig = {
	value: {
		label: 'Задачи',
	},
	MaterialPlan: {
		label: 'Материалы (План)',
		color: COLORS[0],
	},
	MaterialOverhead: {
		label: 'Материалы (Сверх плана)',
		color: COLORS[1],
	},
	WorkPlan: {
		label: 'Работы (План)',
		color: COLORS[2],
	},
	WorkOverhead: {
		label: 'Работы (Сверх плана)',
		color: COLORS[3],
	},
	OtherPlan: {
		label: 'Прочие (План)',
		color: COLORS[4],
	},
	OtherOverhead: {
		label: 'Прочие (Сверх плана)',
		color: COLORS[5],
	},
	Allocated: {
		label: 'Накладные расходы',
		color: '#ff4f42',
	},
};

type FinanceData = {
	type: string;
	value: number;
	originalType: ResourceType | 'Allocated';
	isOverhead: boolean;
};

const createFinanceChartData = (works: ProjectWorkEntity[]): FinanceData[] => {
	const categories = {
		Material: 'Material',
		Work: 'Work',
		Other: 'Other',
	};

	const aggregatedData = works.reduce(
		(acc, work) => {
			const addAmount = (category: keyof typeof categories, amount: number) => {
				const key = work.isOverhead ? 'Overhead' : 'Plan';
				acc[category][key] += amount;
			};

			addAmount('Material', Number(work.actualMaterialPrice));
			addAmount('Work', Number(work.actualWorkPrice));
			addAmount('Other', Number(work.actualOtherExpenses));

			return acc;
		},
		{
			Material: { Plan: 0, Overhead: 0 },
			Work: { Plan: 0, Overhead: 0 },
			Other: { Plan: 0, Overhead: 0 },
		},
	);

	return Object.entries(aggregatedData).flatMap(([category, values]) => [
		{
			type: `${category}Plan`,
			value: values.Plan,
			originalType: category as ResourceType,
			isOverhead: false,
		},
		{
			type: `${category}Overhead`,
			value: values.Overhead,
			originalType: category as ResourceType,
			isOverhead: true,
		},
	]);
};

const transformToBarData = (chartData: FinanceData[]) => {
	const result: Record<
		string,
		{ Plan: number; Overhead: number; Allocated: number }
	> = {};

	// biome-ignore lint/complexity/noForEach: <explanation>
	chartData.forEach((item) => {
		const category =
			item.originalType === 'Allocated'
				? 'Allocated'
				: resourceTypeMapper[item.originalType];

		if (!result[category]) {
			result[category] = { Plan: 0, Overhead: 0, Allocated: 0 };
		}

		if (item.originalType === 'Allocated') {
			result[category].Allocated = item.value;
		} else if (item.isOverhead) {
			result[category].Overhead += item.value;
		} else {
			result[category].Plan += item.value;
		}
	});

	return Object.entries(result).map(([name, values]) => ({
		name,
		...values,
	}));
};

export function FinanceBarChart({
	projectId,
	className,
}: {
	projectId: number;
	className?: string;
}) {
	const { data: transactions } = useGetTransactions({ projectId });
	// const { data: project } = useGetProject(projectId, {
	// 	query: {
	// 		select: (data) => ({
	// 			contractAmount: data.contractAmount,
	// 		}),
	// 	},
	// });
	// const { data: agreements } = useGetProjectAgreements(projectId, {
	// 	query: { select: (data) => data.map((item) => item.amountChange) },
	// });
	const { data: works } = useGetProjectWorks({ projectId });

	const baseChartData = useMemo(
		() => createFinanceChartData(works ?? []),
		[works],
	);

	const { data: cashFlows, isPending } = useGetCashFlows({});

	const { totals } = useMemo((): {
		articlesData: Record<string, ArticleData>;
		months: string[];
		totals: Totals;
	} => {
		if (!cashFlows) {
			return {
				articlesData: {},
				months: [],
				totals: {
					months: {},
					total: 0,
					allocated: 0,
				},
			};
		}

		const getMonthKey = (date: Date) => {
			const d = new Date(date);
			return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
		};

		const articles: Record<string, ArticleData> = {};
		const monthsSet = new Set<string>();
		const totals: Totals = {
			months: {},
			total: 0,
			allocated: 0,
		};

		const projectIncomeGrossProfit: Record<string, number> = {};
		const projectOutcomeGrossProfit: Record<string, number> = {};
		const totalIncomeGrossProfit: Record<string, number> = {};
		const totalOutcomeGrossProfit: Record<string, number> = {};

		for (const cf of cashFlows) {
			const monthKey = getMonthKey(cf.accrualDate);
			const amount = cf.amount;
			if (cf.article?.type === TransactionType.Income) {
				totalIncomeGrossProfit[monthKey] =
					(totalIncomeGrossProfit[monthKey] || 0) + amount;
				if (cf.projectId === projectId) {
					projectIncomeGrossProfit[monthKey] =
						(projectIncomeGrossProfit[monthKey] || 0) + amount;
				}
			}
			if (cf.article?.type === TransactionType.Outcome) {
				totalOutcomeGrossProfit[monthKey] =
					(totalOutcomeGrossProfit[monthKey] || 0) + amount;
				if (cf.projectId === projectId) {
					projectOutcomeGrossProfit[monthKey] =
						(projectOutcomeGrossProfit[monthKey] || 0) + amount;
				}
			}

			if (
				cf.article?.category === TransactionCategory.IndirectCosts &&
				cf.article?.title
			) {
				const articleName = cf.article.title;
				monthsSet.add(monthKey);

				if (!articles[articleName]) {
					articles[articleName] = {
						months: {},
						monthsProj: {},
						monthsAny: {},
						total: 0,
						totalProj: 0,
						totalAny: 0,
						allocated: 0,
					};
				}

				if (cf.projectId === projectId) {
					articles[articleName].monthsProj[monthKey] =
						(articles[articleName].monthsProj[monthKey] || 0) + amount;
					articles[articleName].totalProj += amount;
				} else if (!cf.projectId) {
					articles[articleName].monthsAny[monthKey] =
						(articles[articleName].monthsAny[monthKey] || 0) + amount;
					articles[articleName].totalAny += amount;
				}

				articles[articleName].months[monthKey] =
					(articles[articleName].months[monthKey] || 0) + amount;
				articles[articleName].total += amount;
				totals.months[monthKey] = (totals.months[monthKey] || 0) + amount;
				totals.total += amount;
			}
		}

		const sortedMonths = Array.from(monthsSet).sort();

		for (const [articleName, data] of Object.entries(articles)) {
			for (const monthKey of sortedMonths) {
				const xProj = data.monthsProj[monthKey] || 0;
				const xAny = data.monthsAny[monthKey] || 0;

				const Yi =
					(totalIncomeGrossProfit[monthKey] || 0) -
					(totalOutcomeGrossProfit[monthKey] || 0);
				const Zi =
					(projectIncomeGrossProfit[monthKey] || 0) -
					(projectOutcomeGrossProfit[monthKey] || 0);

				if (Yi > 0) {
					const allocated = xProj + xAny * (Zi / Yi);
					data.allocated += allocated;
					totals.allocated += allocated;
				} else {
					data.allocated += xProj;
					totals.allocated += xProj;
				}
			}
		}

		return {
			articlesData: articles,
			months: sortedMonths,
			totals,
		};
	}, [cashFlows, projectId]);

	const chartData = useMemo(
		() => [
			...baseChartData,
			{
				type: 'Allocated',
				value: totals.allocated,
				originalType: 'Allocated' as ResourceType,
				isOverhead: false,
			},
		],
		[baseChartData, totals.allocated],
	);
	const totalPlan = useMemo(
		() =>
			chartData
				.filter((d) => !d.isOverhead)
				.reduce((acc, curr) => acc + curr.value, 0),
		[chartData],
	);

	const totalOverhead = useMemo(
		() =>
			chartData
				.filter((d) => d.isOverhead)
				.reduce((acc, curr) => acc + curr.value, 0),
		[chartData],
	);

	const { income, outcome } = useMemo(() => {
		return (
			(transactions ?? []).reduce(
				(acc, transaction) => {
					const amount = transaction.cashFlows
						.filter((item) => {
							if (projectId && item.projectId === projectId) {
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
	}, [transactions, projectId]);

	const barData = transformToBarData(chartData);

	return (
		<SingleWidget
			className={cn('size-full min-w-[220px] 2xl:min-w-[260px]', className)}
			title="Финансы"
		>
			<FinancesCollectionWrapper
				illustrationHeight={150}
				illustrationWidth={150}
				isEmpty={(works?.length ?? 0) === 0}
				description="Здесь статистика по финансам"
			>
				<ChartContainer
					config={chartConfig}
					className="aspect-square h-full max-h-[350px]"
				>
					<BarChart
						data={barData}
						margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
						barGap={0}
						barCategoryGap={20}
					>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis
							dataKey="name"
							tick={{ fontSize: 12 }}
							angle={-45}
							textAnchor="end"
						/>
						<YAxis />
						<Tooltip
							content={({ active, payload }) => {
								if (active && payload?.length) {
									const data = payload[0].payload;
									return (
										<div className="rounded-lg border bg-background p-3 shadow-sm">
											<h4 className="mb-2 font-semibold">{data.name}</h4>
											<div className="grid gap-1">
												<div className="flex justify-between">
													<span>План:</span>
													<span>{data.Plan.toLocaleString()} ₽</span>
												</div>
												<div className="flex justify-between">
													<span>Сверх плана:</span>
													<span>{data.Overhead.toLocaleString()} ₽</span>
												</div>
												{data.Allocated > 0 && (
													<div className="flex justify-between">
														<span>Накладные:</span>
														<span>{data.Allocated.toLocaleString()} ₽</span>
													</div>
												)}
											</div>
										</div>
									);
								}
								return null;
							}}
						/>
						<Legend
							wrapperStyle={{ paddingTop: 20 }}
							formatter={(value) => (
								<span className="text-sm text-muted-foreground">{value}</span>
							)}
						/>
						<Bar
							dataKey="Plan"
							stackId="a"
							fill={chartConfig.MaterialPlan.color}
							name="Плановые расходы"
						/>
						<Bar
							dataKey="Overhead"
							stackId="a"
							fill={chartConfig.MaterialOverhead.color}
							name="Сверхплановые расходы"
						/>
						<Bar
							dataKey="Allocated"
							fill={chartConfig.Allocated.color}
							name="Накладные расходы"
						/>
					</BarChart>
				</ChartContainer>
			</FinancesCollectionWrapper>
		</SingleWidget>
	);
}
