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

export const IndirectCosts = ({ projectId }: { projectId: number }) => {
	const { data: cashFlows, isPending } = useGetCashFlows({});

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

	if (isPending) return <div>Загрузка...</div>;

	return (
		<div className="overflow-x-auto">
			<table className="w-full border-collapse">
				<thead>
					<tr className="bg-gray-200">
						<th className="border p-2 text-left">Статья</th>
						{months.map((month) => (
							<th key={month} className="border p-2 text-right">
								{new Date(month).toLocaleString('ru', { month: 'long' })}
							</th>
						))}
						<th className="border p-2 text-right">Общий фонд (₽)</th>
						<th className="border p-2 text-right">Отнесено на проект (₽)</th>
						<th className="border p-2 text-right">% Покрытия</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(articlesData).map(([article, data]) => (
						<tr key={article} className="border-b">
							<td className="border p-2">{article}</td>
							{months.map((month) => (
								<td key={month} className="border p-2 text-right">
									{data.months[month]?.toLocaleString() || '0'}
								</td>
							))}
							<td className="border p-2 text-right">
								{data.total.toLocaleString()}
							</td>
							<td className="border p-2 text-right">
								{data.allocated.toLocaleString()}
							</td>
							<td className="border p-2 text-right">
								{((data.allocated / data.total) * 100 || 0).toFixed(2)}%
							</td>
						</tr>
					))}
					<tr className="bg-gray-100 font-medium">
						<td className="border p-2">Итого</td>
						{months.map((month) => (
							<td key={month} className="border p-2 text-right">
								{totals.months[month]?.toLocaleString() || '0'}
							</td>
						))}
						<td className="border p-2 text-right">
							{totals.total.toLocaleString()}
						</td>
						<td className="border p-2 text-right">
							{totals.allocated.toLocaleString()}
						</td>
						<td className="border p-2 text-right">
							{((totals.allocated / totals.total) * 100 || 0).toFixed(2)}%
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	);
};
