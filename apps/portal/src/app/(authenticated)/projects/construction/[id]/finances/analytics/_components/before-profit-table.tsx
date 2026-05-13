import { useGetCashFlows } from '@manage-easy/sdk/hooks/cashFlows';
import { TransactionCategory, TransactionType } from '@manage-easy/sdk/types';
import { useMemo } from 'react';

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

export const ProfitabilityTable = ({ projectId }: { projectId?: number }) => {
	const { data: cashFlows, isPending } = useGetCashFlows({});

	const incomes = (cashFlows ?? [])
		.filter(
			(cf) =>
				cf.projectId === projectId &&
				cf.article?.type === TransactionType.Income,
		)
		.reduce((sum, cf) => sum + cf.amount, 0);
	const outcomes = (cashFlows ?? [])
		.filter(
			(cf) =>
				cf.projectId === projectId &&
				cf.article?.type === TransactionType.Outcome,
		)
		.reduce((sum, cf) => sum + cf.amount, 0);
	/// Операционные расходы
	const indirectCosts = (cashFlows ?? [])
		.filter(
			(cf) =>
				cf.projectId === projectId &&
				cf.article?.category === TransactionCategory.IndirectCosts,
		)
		.reduce((sum, cf) => sum + cf.amount, 0);
	/// До чистой прибыли
	const beforeNetProfit = (cashFlows ?? [])
		.filter(
			(cf) =>
				cf.projectId === projectId &&
				cf.article?.category === TransactionCategory.BeforeNetProfit,
		)
		.reduce((sum, cf) => sum + cf.amount, 0);

	const { articlesData, months, totals } = useMemo((): {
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

	const metrics = {
		grossMargin: ((incomes - outcomes) / incomes) * 100,
		operatingMargin: ((incomes - outcomes - indirectCosts) / incomes) * 100,
		netMargin:
			((incomes - outcomes - indirectCosts - beforeNetProfit) / incomes) * 100,
		// TODO
		averageMargin: 0,
		coverageRatio: (totals.allocated / totals.total) * 100,
	};

	const formatMetric = (value: number) => {
		if (!Number.isFinite(value)) return '0.00';
		return Math.abs(value).toFixed(2);
	};

	if (isPending) return <div>Загрузка...</div>;
	if (!metrics) return null;

	return (
		<div className="overflow-x-auto rounded-lg shadow-md">
			<table className="w-full text-left text-sm text-gray-500">
				<thead className="bg-gray-50 text-xs uppercase text-gray-700">
					<tr>
						<th scope="col" className="px-6 py-3">
							Показатель
						</th>
						<th scope="col" className="px-6 py-3 text-right">
							Значение
						</th>
					</tr>
				</thead>
				<tbody>
					<tr className="border-b bg-white hover:bg-gray-50">
						<td className="px-6 py-4 font-medium text-gray-900">
							Рентабельность по валовой прибыли
						</td>
						<td className="px-6 py-4 text-right font-semibold">
							{formatMetric(metrics.grossMargin)}%
						</td>
					</tr>

					<tr className="border-b bg-white hover:bg-gray-50">
						<td className="px-6 py-4 font-medium text-gray-900">
							Рентабельность по операционной
						</td>
						<td className="px-6 py-4 text-right font-semibold">
							{formatMetric(metrics.operatingMargin)}%
						</td>
					</tr>

					<tr className="border-b bg-white hover:bg-gray-50">
						<td className="px-6 py-4 font-medium text-gray-900">
							Рентабельность по чистой прибыли
						</td>
						<td className="px-6 py-4 text-right font-semibold">
							{formatMetric(metrics.netMargin)}%
						</td>
					</tr>

					{/* <tr className="border-b bg-white hover:bg-gray-50">
						<td className="px-6 py-4 font-medium text-gray-900">
							Средняя маржа по этапам
						</td>
						<td className="px-6 py-4 text-right font-semibold">
							{formatMetric(metrics.averageMargin)}%
						</td>
					</tr> */}

					<tr className="border-b bg-white hover:bg-gray-50">
						<td className="px-6 py-4 font-medium text-gray-900">
							Доля покрытия косвенных расходов
						</td>
						<td className="px-6 py-4 text-right font-semibold">
							{formatMetric(metrics.coverageRatio)}%
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	);
};
// const metrics = useMemo(() => {
// 	if (!cashFlows) return null;

// 	const categories = {
// 		revenue: 0,
// 		directCosts: 0,
// 		indirectCosts: 0,
// 		beforeNetProfit: 0,
// 		projectIndirect: 0,
// 		totalIndirect: 0,
// 		stages: { income: incomes, costs: outcomes },
// 	};

// 	for (const cf of cashFlows) {
// 		const amount = cf.amount;
// 		const category = cf.article?.category;

// 		switch (category) {
// 			case TransactionCategory.Revenue:
// 				categories.revenue += amount;
// 				break;
// 			case TransactionCategory.DirectCosts:
// 				categories.directCosts += amount;
// 				break;
// 			case TransactionCategory.IndirectCosts:
// 				categories.indirectCosts += amount;
// 				categories.totalIndirect += amount;
// 				break;
// 			case TransactionCategory.BeforeNetProfit:
// 				categories.beforeNetProfit += amount;
// 				break;
// 		}
// 	}

// 	const safeCalculate = (numerator: number, denominator: number) => {
// 		if (denominator === 0) return 0;
// 		return (numerator / denominator) * 100;
// 	};

// 	const grossProfit = categories.revenue - categories.directCosts;
// 	const operatingProfit = grossProfit - categories.indirectCosts;
// 	const netProfit = operatingProfit - categories.beforeNetProfit;

// 	return {
// 		grossMargin: ((incomes - outcomes) / incomes) * 100,
// 		operatingMargin: safeCalculate(operatingProfit, categories.revenue),
// 		netMargin: safeCalculate(netProfit, categories.revenue),
// 		averageMargin: safeCalculate(
// 			categories.stages.income - categories.stages.costs,
// 			categories.stages.income,
// 		),
// 		coverageRatio: safeCalculate(
// 			categories.projectIndirect,
// 			categories.totalIndirect,
// 		),
// 	};
// }, [cashFlows, incomes, outcomes]);
