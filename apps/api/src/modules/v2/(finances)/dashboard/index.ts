import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
	FinancialArticle,
	Prisma,
	TransactionCategory,
	TransactionType,
} from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import dayjs from 'dayjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	BalanceDto,
	IncomeOutcomeWidgetEntriesDto,
	mapBalanceDto,
	mapIncomeOutcomeWidgetEntriesDto,
} from './models';

type Period = {
	from?: Date;
	to?: Date;
};

export const CashFlowReportItem = Type.Recursive(
	(Self) =>
		Type.Object({
			title: Type.String(),
			isTotal: Type.Optional(Type.Boolean()),
			isTransfer: Type.Optional(Type.Boolean()),
			isBold: Type.Optional(Type.Boolean()),
			icon: Type.Optional(
				t.UnionEnum(['TrendingUp', 'TrendingDown', 'ArrowLeftRight']),
			),
			isPercentage: Type.Optional(Type.Boolean()),
			months: Type.Optional(Type.Record(Type.String(), Type.Number())),
			total: Type.Optional(Type.Number()),
			subRows: Type.Optional(Type.Array(Self)),
		}),
	{
		$id: '#/components/schemas/CashFlowReportItem',
	},
);
type CashFlowReportRowDataType = typeof CashFlowReportItem.static;

export const PnLReportItem = t.Recursive(
	(Self) =>
		t.Object({
			title: t.String(),
			icon: t.Optional(t.String()),
			isTotal: t.Optional(t.Boolean()),
			isBold: t.Optional(t.Boolean()),
			isPercentage: t.Optional(t.Boolean()),
			months: t.Record(t.String(), t.Number()),
			total: t.Optional(t.Number()),
			subRows: t.Optional(t.Array(Self)),
		}),
	{
		$id: '#/components/schemas/PnLReportItem',
	},
);
type PnLReportRowDataType = typeof PnLReportItem.static;

@ApiTags('finances')
@Controller('finances')
export class FinancesWidgetsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: 'cash-flows',
		summary: 'Отчет о ДДС',
		validate: {
			response: {
				schema: Type.Array(CashFlowReportItem),
			},
			request: [
				{
					type: 'query',
					name: 'year',
					schema: t.Number(),
				},
			],
		},
	})
	async getCashFlowReport(
		year: number,
	): Promise<(typeof CashFlowReportItem.static)[]> {
		// 1. Сформируем границы периода: c 1 января по 31 декабря указанного года
		const startDate = new Date(year, 0, 1); // 1 января
		const endDate = new Date(year, 11, 31); // 31 декабря

		// 2. Для удобства соберём массив ключей месяцев "YYYY-MM" за весь год
		const monthKeys: string[] = [];
		for (let m = 0; m < 12; m++) {
			const mm = (m + 1).toString().padStart(2, '0');
			monthKeys.push(`${year}-${mm}`);
		}

		// 3. Посчитаем начальный остаток ("Денег на начало периода").
		//    Логика: берем сумму fixedBalance у всех счетов + (Все входящие минус все исходящие транзакции ДО startDate).
		//    Переводы (Transfer) в масштабе всей компании дают чистый 0 (деньги гоняем внутри).
		//    Потому при вычислении общего остатка до начала периода мы будем учитывать лишь Income/Outcome.
		const allAccounts = await this.prismaService.financialAccount.findMany();
		let beginningBalance = allAccounts.reduce(
			(acc, account) => acc + Number(account.initialBalance),
			0,
		);
		// Найдем все транзакции ДО startDate:
		const transactionsBefore = await this.prismaService.transaction.findMany({
			where: {
				date: { lt: startDate },
				type: { not: TransactionType.Transfer },
			},
		});
		for (const tx of transactionsBefore) {
			if (tx.type === 'Income') {
				beginningBalance += Number(tx.amount);
			} else if (tx.type === 'Outcome') {
				beginningBalance -= Number(tx.amount);
			}
		}

		// 4. Загрузим все транзакции за нужный год
		const transactionsInYear = await this.prismaService.transaction.findMany({
			where: {
				date: { gte: startDate, lt: endDate },
			},
			include: {
				cashFlows: {
					include: {
						article: true,
					},
				},
			},
		});

		// 5. «Нераспределенные» объекты (если нет cashFlows), мы их тоже должны отразить.
		//    Разделим их по типу: Нераспределенные (поступления) и Нераспределенные (списание).
		//    Будем параллельно собирать суммы по статьям:
		//    articleId -> { [YYYY-MM]: число }
		//    Но для удобства сделаем три такие мапы: one для Income, one для Outcome, one для Transfer (и вложенность).
		//    НО поскольку у нас много уровней вложенности, готовим структуру для итогового дерева.

		// Сначала извлечём ВСЕ статьи из БД, чтобы построить дерево
		const allArticles = await this.prismaService.financialArticle.findMany({
			where: { isArchived: false },
			include: {
				subArticles: true, // Чтоб сразу цеплялись дети
			},
		});

		// Сформируем удобный индекс по id
		const articleMap: Record<number, (typeof allArticles)[0]> = {};
		for (const article of allArticles) {
			articleMap[article.id] = article;
		}

		// 5.1. Подготовим мапу "articleId -> months -> sum" инициализированную нулями
		type MonthSum = { [month: string]: number };
		const articleIncomeMap: Record<number, MonthSum> = {}; // Для дохода
		const articleOutcomeMap: Record<number, MonthSum> = {}; // Для расхода
		const articleTransferMap: Record<number, MonthSum> = {}; // Для переводов

		for (const article of allArticles) {
			articleIncomeMap[article.id] = {};
			articleOutcomeMap[article.id] = {};
			articleTransferMap[article.id] = {};
			for (const mk of monthKeys) {
				articleIncomeMap[article.id][mk] = 0;
				articleOutcomeMap[article.id][mk] = 0;
				articleTransferMap[article.id][mk] = 0;
			}
		}

		// "Нераспределенные" суммы по месяцу (для income/outcome отдельно)
		const undistributedIncome: MonthSum = {};
		const undistributedOutcome: MonthSum = {};
		for (const mk of monthKeys) {
			undistributedIncome[mk] = 0;
			undistributedOutcome[mk] = 0;
		}

		// 6. Разложим транзакции по monthKeys и их статьям (через cashFlows).
		//    Если пустой cashFlows — уходит в «Нераспределенные».
		for (const tx of transactionsInYear) {
			// monthKey
			const mm = (tx.date.getMonth() + 1).toString().padStart(2, '0');
			const yyyyMM = `${tx.date.getFullYear()}-${mm}`;

			if (tx.cashFlows?.length) {
				// Есть конкретные статьи
				for (const cf of tx.cashFlows) {
					const articleId = cf.articleId;
					if (!articleId) {
						continue;
					}
					const sum = Number(cf.amount);

					// Важно понимать: tx.type (Income/Outcome/Transfer) и cf.amount ≥ 0
					if (tx.type === 'Income') {
						articleIncomeMap[articleId][yyyyMM] += sum;
					} else if (tx.type === 'Outcome') {
						// Обычно для расхода мы делаем отрицательную сумму, но можно просто хранить «плюс»,
						// а потом при отображении делать "-". Для единообразия сохраним как отрицательное:
						articleOutcomeMap[articleId][yyyyMM] -= sum;
					} else if (tx.type === 'Transfer') {
						articleTransferMap[articleId][yyyyMM] += sum;
					}
				}
			} else {
				// Пустой cashFlows -> Нераспределенная статья
				if (tx.type === 'Income') {
					undistributedIncome[yyyyMM] += Number(tx.amount);
				} else if (tx.type === 'Outcome') {
					undistributedOutcome[yyyyMM] -= Number(tx.amount);
				}
				// Если Transfer без cashFlows,
				// обычно логично не делать «нераспределенную» — это чисто внутри счётов.
				// Но, при желании, можно аналогично вести "undistributedTransfer".
			}
		}

		// 7. Построение дерева RowDataType:
		//    у нас есть top-level статьи (у которых parentId = null), и у каждой могут быть subArticles (рекурсия).
		//    Каждый узел: {
		//      title,
		//      months: { ... },
		//      subRows: [ ...child... ],
		//    }

		/**
		 * Рекурсивная функция, чтобы собрать дерево RowDataType из FinancialArticle
		 * + сумм, хранящихся в articleIncomeMap / articleOutcomeMap / articleTransferMap.
		 */
		function buildFlatSection(
			articles: typeof allArticles,
			type: TransactionType,
			monthKeys: string[],
		): CashFlowReportRowDataType[] {
			return articles
				.filter((a) => a.type === type)
				.map((article) => {
					const months: MonthSum = {};

					for (const mk of monthKeys) {
						months[mk] =
							articleIncomeMap[article.id]?.[mk] +
							articleOutcomeMap[article.id]?.[mk] +
							articleTransferMap[article.id]?.[mk];
					}

					return {
						title: article.title,
						months,
					};
				});
		}
		// Собираем массив RowDataType для доходных статей, расходных и т.д.
		// Но чтобы точно повторить ваш формат «Поступления», «Списания» — часто делают искусственные «шапки»,
		// а внутрь уже подстатьи. Пример:
		const incomeRoot: CashFlowReportRowDataType = {
			title: 'Поступления',
			icon: 'TrendingUp',
			months: {},
			subRows: [],
		};
		const outcomeRoot: CashFlowReportRowDataType = {
			title: 'Списания',
			icon: 'TrendingDown',
			months: {},
			subRows: [],
		};
		const transferRoot: CashFlowReportRowDataType = {
			title: 'Переводы между счетами',
			icon: 'ArrowLeftRight',
			isTransfer: true,
			months: {},
			subRows: [],
		};

		// Заполним нулями
		for (const mk of monthKeys) {
			if (!incomeRoot.months) incomeRoot.months = {};
			if (!outcomeRoot.months) outcomeRoot.months = {};
			if (!transferRoot.months) transferRoot.months = {};
			incomeRoot.months[mk] = 0;
			outcomeRoot.months[mk] = 0;
			transferRoot.months[mk] = 0;
		}

		transferRoot.subRows = buildFlatSection(allArticles, 'Transfer', monthKeys);

		// Дополнительно прибавим «Нераспределенные (поступления)» и «Нераспределенные (списание)», если там есть что-то
		// — проверяем, есть ли в undistributedIncome / undistributedOutcome не нули
		const undistributedIncomeRow: CashFlowReportRowDataType = {
			title: 'Нераспределенные (поступления)',
			months: { ...undistributedIncome },
			subRows: [],
		};
		const sumUndistributedIncome = Object.values(undistributedIncome).reduce(
			(a, b) => a + b,
			0,
		);
		const undistributedOutcomeRow: CashFlowReportRowDataType = {
			title: 'Нераспределенные (списание)',
			months: { ...undistributedOutcome },
			subRows: [],
		};
		const sumUndistributedOutcome = Object.values(undistributedOutcome).reduce(
			(a, b) => a + b,
			0,
		);

		if (sumUndistributedIncome !== 0) {
			if (!incomeRoot.subRows) incomeRoot.subRows = [];
			incomeRoot.subRows.push(undistributedIncomeRow);
		}
		if (sumUndistributedOutcome !== 0) {
			if (!outcomeRoot.subRows) outcomeRoot.subRows = [];
			outcomeRoot.subRows.push(undistributedOutcomeRow);
		}
		incomeRoot.subRows = [
			...buildFlatSection(allArticles, 'Income', monthKeys),
			...(sumUndistributedIncome !== 0 ? [undistributedIncomeRow] : []),
		];

		outcomeRoot.subRows = [
			...buildFlatSection(allArticles, 'Outcome', monthKeys),
			...(sumUndistributedOutcome !== 0 ? [undistributedOutcomeRow] : []),
		];
		// Теперь надо пересчитать «итоги» для корневых узлов (incomeRoot, outcomeRoot, transferRoot),
		// чтобы months[...] отражали сумму всех subRows.
		function accumulateRootMonths(root: CashFlowReportRowDataType) {
			// Обойдём всё дерево и суммируем
			for (const mk of monthKeys) {
				let sum = 0;
				// Рекурсивная функция
				function addSubtree(row: CashFlowReportRowDataType) {
					if (row.months?.[mk]) {
						sum += row.months[mk];
					}
					row.subRows?.forEach(addSubtree);
				}
				root.subRows?.forEach(addSubtree);
				if (!root.months) root.months = {};
				root.months[mk] = sum;
			}
			// total за год
			if (!root.months) root.months = {};
			root.total = Object.values(root.months).reduce((acc, v) => acc + v, 0);
		}
		accumulateRootMonths(incomeRoot);
		accumulateRootMonths(outcomeRoot);
		accumulateRootMonths(transferRoot);

		// 8. Создаём строки:
		//    - «Денег на начало периода» (для первого месяца, остальные 0 или “протягивать”?),
		//    - «Изменение за период»,
		//    - «Денег на конец периода» (кумулятивно).

		// 8.1. «Денег на начало периода»
		const beginningRow: CashFlowReportRowDataType = {
			title: 'Денег на начало периода',
			isTotal: true,
			isBold: true,
			months: {},
			subRows: [],
		};
		// Распределим beginningBalance только в ячейку первого месяца, или можно «протянуть»?
		// В вашем примере «2024-01» = 0, «2024-02» = 13200000 и т.п.
		// Но логичнее часто показывать, что на 01.01 — эта сумма.
		// Допустим, начальный остаток показываем только в первом месяце:
		for (const mk of monthKeys) {
			if (!beginningRow.months) beginningRow.months = {};
			beginningRow.months[mk] = 0;
		}
		if (!beginningRow.months) beginningRow.months = {};
		beginningRow.months[monthKeys[0]] = beginningBalance;

		// 8.2. «Изменение денег за период» (income + outcome + transfer).
		//      Но outcome у нас уже отрицательное. Transfer в масштабе всей компании = 0,
		//      однако, если вы хотите показать строкой, сложим (transfer) как есть.
		const changeRow: CashFlowReportRowDataType = {
			title: 'Изменение денег за период',
			isTotal: true,
			isBold: true,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			if (!incomeRoot.months) incomeRoot.months = {};
			if (!outcomeRoot.months) outcomeRoot.months = {};
			if (!transferRoot.months) transferRoot.months = {};
			const inc = incomeRoot.months[mk];
			const out = outcomeRoot.months[mk];
			const trf = transferRoot.months[mk];
			if (!changeRow.months) changeRow.months = {};
			changeRow.months[mk] = inc + out + trf;
		}
		if (!changeRow.months) changeRow.months = {};
		changeRow.total = Object.values(changeRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 8.3. «Денег на конец периода» – кумулятивно: начальный остаток + сумма всех изменений помесячно.
		const endOfPeriodRow: CashFlowReportRowDataType = {
			title: 'Денег на конец периода',
			isBold: true,
			months: {},
			subRows: [],
		};
		let cumulative = beginningBalance;
		for (const mk of monthKeys) {
			cumulative += changeRow.months[mk];
			if (!endOfPeriodRow.months) endOfPeriodRow.months = {};
			endOfPeriodRow.months[mk] = cumulative;
		}

		// 2) Начинаем цикл по месяцам. prevEnd будет хранить "конец предыдущего месяца"
		let prevEnd = beginningBalance; // Начальный остаток перед первым месяцем

		for (let i = 0; i < monthKeys.length; i++) {
			const mk = monthKeys[i];

			// 2.1) "Денег на начало" текущего месяца = "конец предыдущего"
			beginningRow.months[mk] = prevEnd;

			// 2.2) Считаем "Изменение денег за период" (то есть income + outcome + transfer)
			if (!incomeRoot.months) incomeRoot.months = {};
			if (!outcomeRoot.months) outcomeRoot.months = {};
			if (!transferRoot.months) transferRoot.months = {};
			const inc = incomeRoot.months[mk];
			const out = outcomeRoot.months[mk];
			const trf = transferRoot.months[mk];
			const monthlyChange = inc + out + trf; // У вас out уже "минусом"

			changeRow.months[mk] = monthlyChange;

			// 2.3) «Денег на конец периода» = "начало" + "изменение"
			const endOfThisMonth = prevEnd + monthlyChange;
			if (!endOfPeriodRow.months) endOfPeriodRow.months = {};
			endOfPeriodRow.months[mk] = endOfThisMonth;

			// 2.4) На следующей итерации "начало следующего месяца" = "конец текущего"
			prevEnd = endOfThisMonth;
		}

		// 3) Итоговые суммы за весь год (total)
		changeRow.total = Object.values(changeRow.months).reduce(
			(a, b) => a + b,
			0,
		);
		// endOfPeriodRow.total — если хотите, можно взять конец последнего месяца:
		if (!endOfPeriodRow.months) endOfPeriodRow.months = {};
		endOfPeriodRow.total =
			endOfPeriodRow.months[monthKeys[monthKeys.length - 1]];

		// 9. Собираем итоговый массив
		//    порядок, как в вашем примере:
		//    1) "Денег на начало периода"
		//    2) "Поступления" (с подкатегориями)
		//    3) "Списания" (с подкатегориями)
		//    4) "Переводы между счетами"
		//    5) "Изменение денег за период"
		//    6) "Денег на конец периода"
		const data: CashFlowReportRowDataType[] = [
			beginningRow,
			incomeRoot,
			outcomeRoot,
			transferRoot,
			changeRow,
			endOfPeriodRow,
		];

		return data;
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'pnl-report',
		summary: 'Отчет о Прибылях и Убытках',
		validate: {
			response: {
				schema: Type.Array(PnLReportItem),
			},
			request: [
				{
					type: 'query',
					name: 'year',
					schema: t.Number(),
				},
			],
		},
	})
	async getPnLReport(year: number): Promise<(typeof PnLReportItem.static)[]> {
		// 1) Пределы периода
		const startDate = new Date(year, 0, 1);
		const endDate = new Date(year, 11, 31);

		let priorProfitBalance = 0;

		// Загрузим транзакции до начала года (исключаем Transfer И исключаем те, где category=Exclude):
		const transactionsBefore = await this.prismaService.transaction.findMany({
			where: {
				date: { lt: startDate },
				type: { not: TransactionType.Transfer },
				// чтобы исключить Exclude, нужно дополнительно фильтровать cashFlows/article
				// либо делать approach через .some(...) c relationFilters (Prisma),
				// или загружать все, потом отсеивать. Ниже — один из вариантов:
			},
			include: {
				cashFlows: {
					include: { article: true },
				},
			},
		});

		for (const tx of transactionsBefore) {
			// Проверим у каждого cashFlow — article.category != 'Exclude'
			// Если хоть один cashFlow != 'Exclude', мы учитываем сумму. Или вы хотите учитывать построчно?
			// Обычно для P&L логики смотрят "Если ВСЕ статьи Exclude => пропускаем, иначе -> учитываем".
			// Ниже упрощённый вариант, что если хоть один cf не exclude => учитываем.
			let isAllExclude = true;
			for (const cf of tx.cashFlows) {
				if (cf.article?.category !== 'Exclude') {
					isAllExclude = false;
					break;
				}
			}
			if (isAllExclude) {
				// значит полностью пропускаем
				continue;
			}
			// Иначе учитываем tx.amount, в зависимости от Income/Outcome
			if (tx.type === 'Income') {
				priorProfitBalance += Number(tx.amount);
			} else if (tx.type === 'Outcome') {
				priorProfitBalance -= Number(tx.amount);
			}
		}

		// 2) Список месяцев 'YYYY-MM'
		const monthKeys: string[] = [];
		for (let m = 0; m < 12; m++) {
			const mm = (m + 1).toString().padStart(2, '0');
			monthKeys.push(`${year}-${mm}`);
		}

		// 3) Забираем все транзакции (исключая Transfer)
		const transactions = await this.prismaService.transaction.findMany({
			where: {
				date: { gte: startDate, lte: endDate },
				type: { not: TransactionType.Transfer },
			},
			include: {
				cashFlows: {
					include: {
						article: true,
					},
				},
			},
		});

		// 4) Загрузим статьи (неархивированные) + subArticles
		const allArticles = await this.prismaService.financialArticle.findMany({
			where: { isArchived: false },
			include: {
				subArticles: true,
			},
		});

		// 5) Сформируем мапу articleMonthMap[articleId][YYYY-MM] = сумма
		type MonthSum = Record<string, number>;
		const articleMonthMap: Record<number, MonthSum> = {};
		const allArticlesWithSub = allArticles.flatMap((article) => [
			article,
			...article.subArticles,
		]);
		for (const art of allArticlesWithSub) {
			articleMonthMap[art.id] = {};
			for (const mk of monthKeys) {
				articleMonthMap[art.id][mk] = 0;
			}
		}

		// 6) Суммируем транзакции в articleMonthMap
		for (const tx of transactions) {
			const mm = (tx.date.getMonth() + 1).toString().padStart(2, '0');
			const yyyyMM = `${tx.date.getFullYear()}-${mm}`;

			if (!tx.cashFlows?.length) continue;

			for (const cf of tx.cashFlows) {
				const articleId = cf.articleId;
				if (!articleId) {
					continue;
				}
				const sum = Number(cf.amount);
				const sign = tx.type === 'Income' ? 1 : -1;
				articleMonthMap[articleId][yyyyMM] += sign * sum;
			}
		}

		// 7) mapCategory — переводит (article.category, article.type) => нужный ключ
		function mapCategory(
			cat: TransactionCategory,
			articleType: TransactionType,
		) {
			switch (cat) {
				case 'Revenue':
					return 'revenue';
				case 'DirectCosts':
					return 'direct_costs';
				case 'IndirectCosts':
					return 'indirect_costs';
				case 'BeforeNetProfit':
					return 'before_net_profit';
				case 'AfterNetProfit':
					return 'after_net_profit';
				case 'Other':
					// Income => other_income, иначе other_expense
					return articleType === 'Income' ? 'other_income' : 'other_expense';
				case 'Exclude':
					return 'exclude';
				default:
					return 'other_expense';
			}
		}

		// 8) Функция, строящая RowDataType для статьи + вложенных (только тех, что имеют ту же категорию)
		//    Если вы хотите, чтобы внутри одной «шапки» оказывались ТОЛЬКО дети с тем же catKey,
		//    используйте отбор: if (mapCategory(child.category, child.type) === catKey).
		function buildArticleRow(
			article: FinancialArticle & { subArticles?: FinancialArticle[] },
			catKey: string,
		): PnLReportRowDataType {
			// Месячная сумма ТЕКУЩЕЙ статьи
			const rowMonths: Record<string, number> = {
				...articleMonthMap[article.id],
			};

			// Отбираем детей, у которых такая же категория
			const childArticles = (article.subArticles || []).filter((child) => {
				return mapCategory(child.category, child.type) === catKey;
			});

			// Рекурсивно строим поддерево
			const childRows = childArticles.map((child) =>
				buildArticleRow(child, catKey),
			);

			// Если хотим родителю + сумму детей
			for (const ch of childRows) {
				for (const mk of monthKeys) {
					rowMonths[mk] += ch.months?.[mk] ?? 0;
				}
			}

			const total = Object.values(rowMonths).reduce((acc, v) => acc + v, 0);
			return {
				title: article.title,
				months: rowMonths,
				total,
				subRows: childRows,
			};
		}

		// 9) Создаём «шапки» (categoryRows)
		type CategoryKey =
			| 'revenue'
			| 'production_costs'
			| 'administrative_expenses'
			| 'commercial_expenses'
			| 'bank_service_fees'
			| 'before_net_profit'
			| 'after_net_profit'
			| 'other_income'
			| 'other_expense'
			| 'exclude';

		const categoryRows: Record<
			CategoryKey,
			Omit<PnLReportRowDataType, 'months'> & { months: Record<string, number> }
		> = {
			revenue: {
				title: 'Выручка',
				icon: 'TrendingUp',
				months: {},
				subRows: [],
			},
			production_costs: {
				title: 'Производственные расходы',
				icon: 'Factory',
				months: {},
				subRows: [],
			},
			administrative_expenses: {
				title: 'Управленческие расходы',
				months: {},
				subRows: [],
			},
			commercial_expenses: {
				title: 'Коммерческие расходы',
				months: {},
				subRows: [],
			},
			bank_service_fees: {
				title: 'Банковские услуги (Расходы)',
				icon: 'MinusCircle',
				months: {},
				subRows: [],
			},
			before_net_profit: {
				title: 'Расходы до чистой прибыли',
				icon: 'TrendingDown',
				months: {},
				subRows: [],
			},
			after_net_profit: {
				title: 'Расходы после чистой прибыли',
				icon: 'Coins',
				months: {},
				subRows: [],
			},
			other_income: {
				title: 'Прочие доходы',
				icon: 'PlusCircle',
				months: {},
				subRows: [],
			},
			other_expense: {
				title: 'Прочие расходы',
				icon: 'MinusCircle',
				months: {},
				subRows: [],
			},
			exclude: {
				title: 'Исключено из P&L',
				months: {},
				subRows: [],
			},
		};

		// Инициализируем months = 0
		for (const catKey of Object.keys(categoryRows) as CategoryKey[]) {
			for (const mk of monthKeys) {
				categoryRows[catKey].months[mk] = 0;
			}
			categoryRows[catKey].total = 0;
		}

		// Найдём корневые статьи
		// 	const allArticlesFlat = allArticles.flatMap(article =>
		// 		[article, ...article.subArticles]
		// );
		const allArticlesFlat = allArticles;
		for (const article of allArticlesFlat) {
			const catKey = mapCategory(article.category, article.type) as CategoryKey;

			if (!categoryRows[catKey]) continue;

			const rowMonths = { ...articleMonthMap[article.id] };
			const total = Object.values(rowMonths).reduce((a, b) => a + b, 0);

			categoryRows[catKey].subRows?.push({
				title: article.title,
				months: rowMonths,
				total,
				subRows: [],
			});
		}

		// Функция для аккумулирования сумм шапки = сумма всех subRows
		function accumulateCategoryRow(catRow: PnLReportRowDataType) {
			for (const mk of monthKeys) {
				catRow.months[mk] = 0;
			}
			for (const rootArticle of catRow.subRows ?? []) {
				for (const mk of monthKeys) {
					catRow.months[mk] += rootArticle.months[mk] || 0;
				}
			}

			catRow.total = Object.values(catRow.months).reduce((a, b) => a + b, 0);
		}
		// function accumulateCategoryRow(catRow: PnLReportRowDataType) {
		// 	// Обнуляем
		// 	for (const mk of monthKeys) {
		// 		catRow.months[mk] = 0;
		// 	}
		// 	// Рекурсия
		// 	function addSubtree(row: PnLReportRowDataType) {
		// 		for (const mk of monthKeys) {
		// 			catRow.months[mk] += row.months?.[mk] ?? 0;
		// 		}
		// 		row.subRows?.forEach(addSubtree);
		// 	}
		// 	catRow.subRows?.forEach(addSubtree);
		// 	catRow.total = Object.values(catRow.months).reduce((a, b) => a + b, 0);
		// }

		// Аккумулируем
		for (const catKey of Object.keys(categoryRows) as CategoryKey[]) {
			accumulateCategoryRow(categoryRows[catKey]);
		}

		// === Теперь формируем конечный массив data с нужным порядком и вставляем туда
		//     промежуточные итоги, рентабельности и т. д. ===

		//
		// 1) "Выручка"
		//
		const revenueRow = categoryRows.revenue;

		//
		// 2) "Производственные расходы"
		//
		const productionRow = categoryRows.production_costs;

		//
		// 3) "Валовая прибыль (ВП)" = revenue + production (учитывая, что production < 0)
		//
		const grossProfitRow: PnLReportRowDataType = {
			title: 'Валовая прибыль (ВП)',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			grossProfitRow.months[mk] =
				(revenueRow.months?.[mk] ?? 0) + (productionRow.months?.[mk] ?? 0);
		}
		grossProfitRow.total = Object.values(grossProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		//
		// 4) "Рентабельность по ВП" = (ВП / Выручка)*100
		//
		const grossMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ВП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const gp =
				grossProfitRow.months[mk as keyof typeof grossProfitRow.months];
			const rv = revenueRow.months[mk];
			const ratio = rv !== 0 ? (gp / rv) * 100 : 0;
			grossMarginRow.months[mk] = ratio;
		}
		// Допустим total = среднее за 12 месяцев или как вы хотите
		grossMarginRow.total =
			Object.values(grossMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		//
		// 5) "Косвенные расходы" = объединяем "Коммерческие" + "Управленческие" как subRows
		//
		//   subRows: [ categoryRows.commercial_expenses, categoryRows.administrative_expenses ]
		//   И аккумулируем
		const cosvennyeRow: PnLReportRowDataType = {
			title: 'Косвенные расходы',
			icon: 'Briefcase',
			months: {},
			subRows: [
				categoryRows.commercial_expenses,
				categoryRows.administrative_expenses,
			],
		};
		// Аккумулируем
		function accumulateRow(root: PnLReportRowDataType) {
			// обнулить
			root.months = {};
			for (const mk of monthKeys) {
				root.months[mk] = 0;
			}
			(function addSubtree(row: PnLReportRowDataType) {
				for (const mk of monthKeys) {
					root.months[mk] += row.months?.[mk] ?? 0;
				}
				row.subRows?.forEach(addSubtree);
			})(root);
			root.total = Object.values(root.months).reduce((a, b) => a + b, 0);
		}
		accumulateRow(cosvennyeRow);

		//
		// 6) "Операционная прибыль" = Валовая прибыль + косвенные (косвенные <0 => фактически вычитаются)
		//
		const operatingProfitRow: PnLReportRowDataType = {
			title: 'Операционная прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const gp =
				grossProfitRow.months[mk as keyof typeof grossProfitRow.months];
			const cv = cosvennyeRow.months[mk]; // <0
			operatingProfitRow.months[mk] = gp + cv;
		}
		operatingProfitRow.total = Object.values(operatingProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		//
		// 7) "Рентабельность по ОП" = (Операционная прибыль / Выручка)*100
		//
		const opMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ОП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const op = operatingProfitRow.months[mk];
			const rv = revenueRow.months[mk];
			opMarginRow.months[mk] = rv !== 0 ? (op / rv) * 100 : 0;
		}
		opMarginRow.total =
			Object.values(opMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		//
		// 8) "Прочие расходы" + "Прочие доходы"
		//
		const otherExp = categoryRows.other_expense;
		const otherInc = categoryRows.other_income;

		//
		// 9) "Прибыль" = Операционная + (прочие доходы + прочие расходы)
		//    (учитывая, что other_expense <0, other_income >0)
		//
		const profitRow: PnLReportRowDataType = {
			title: 'Прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const op =
				operatingProfitRow.months[mk as keyof typeof operatingProfitRow.months];
			const oInc = otherInc.months[mk];
			const oExp = otherExp.months[mk];
			profitRow.months[mk] = op + oInc + oExp;
		}
		profitRow.total = Object.values(profitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		//
		// 10) "Рентабельность" = (Прибыль / Выручка)*100
		//
		const profitMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const pr = profitRow.months[mk as keyof typeof profitRow.months];
			const rv = revenueRow.months[mk];
			profitMarginRow.months[mk] = rv !== 0 ? (pr / rv) * 100 : 0;
		}
		profitMarginRow.total =
			Object.values(profitMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		//
		// 11) "Расходы до чистой прибыли"
		//
		const beforeNet = categoryRows.before_net_profit;

		//
		// 12) "Чистая прибыль" = Прибыль + beforeNet (т.к. beforeNet <0 — фактически вычитаются)
		//
		const netProfitRow: PnLReportRowDataType = {
			title: 'Чистая прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const pr = profitRow.months[mk as keyof typeof profitRow.months];
			const bn = beforeNet.months[mk];
			netProfitRow.months[mk] = pr + bn;
		}
		netProfitRow.total = Object.values(netProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		//
		// 13) "Рентабельность по ЧП" = (Чистая прибыль / Выручка)*100
		//
		const netMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ЧП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const np = netProfitRow.months[mk];
			const rv = revenueRow.months[mk];
			netMarginRow.months[mk] = rv !== 0 ? (np / rv) * 100 : 0;
		}
		netMarginRow.total =
			Object.values(netMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		//
		// 14) "Расходы после чистой прибыли"
		//
		const afterNet = categoryRows.after_net_profit;

		//
		// 15) "Финансовый результат периода" = Чистая прибыль + afterNet
		//
		const periodResultRow: PnLReportRowDataType = {
			title: 'Финансовый результат периода',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			periodResultRow.months[mk] =
				netProfitRow.months[mk] + afterNet.months[mk];
		}
		periodResultRow.total = Object.values(periodResultRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		//
		// 16) "Накопленный финансовый результат"
		//     Считаем кумулятивно помесячно
		//
		const cumulativeResultRow: PnLReportRowDataType = {
			title: 'Накопленный финансовый результат',
			isBold: true,
			months: {},
			total: 0,
			subRows: [],
		};
		let cumul = priorProfitBalance;
		for (const mk of monthKeys) {
			const val = periodResultRow.months[mk];
			cumul += val;
			cumulativeResultRow.months[mk] = cumul;
		}
		cumulativeResultRow.total = cumul;

		// Наконец, собираем всё в итоговый массив data в нужном порядке
		const data: PnLReportRowDataType[] = [
			// 1) Выручка
			revenueRow,
			// 2) Производственные
			productionRow,
			// 3) ВП
			grossProfitRow,
			// 4) Рентабельность по ВП
			grossMarginRow,

			// 5) Косвенные расходы (объединённые)
			cosvennyeRow,
			// 6) Операционная прибыль
			operatingProfitRow,
			// 7) Рентабельность по ОП
			opMarginRow,

			// 8) Прочие расходы
			otherExp,
			// 9) Прочие доходы
			otherInc,
			// 10) Прибыль
			profitRow,
			// 11) Рентабельность
			profitMarginRow,

			// 12) Расходы до ЧП
			beforeNet,
			// 13) Чистая прибыль
			netProfitRow,
			// 14) Рентабельность по ЧП
			netMarginRow,

			// 15) Расходы после ЧП
			afterNet,
			// 16) Финансовый результат периода
			periodResultRow,
			// 17) Накопленный фин. результат
			cumulativeResultRow,
		];

		return data;
	}
	@HttpEndpoint({
		method: 'GET',
		path: 'pnl-report/:projectId',
		summary: 'Отчет о Прибылях и Убытках',
		validate: {
			response: {
				schema: Type.Array(PnLReportItem),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getPnLReportByProject(
		projectId?: number,
	): Promise<(typeof PnLReportItem.static)[]> {
		let startDate: Date;
		let endDate: Date;
		if (projectId) {
			const project = await this.prismaService.project.findUnique({
				where: { id: projectId },
				select: {
					contractSignedDate: true,
					agreements: true,
					createdAt: true,
					contractDuration: true,
				},
			});
			if (!project) {
				throw new Error('Проект не найден');
			}
			const duration =
				project.contractDuration +
				project.agreements.reduce((a, b) => a + b.durationChange, 0);
			startDate = project.createdAt;
			endDate = project.contractSignedDate
				? dayjs(project.contractSignedDate)
						.add(
							duration +
								project.agreements.reduce((a, b) => a + b.durationChange, 0),
							'day',
						)
						.toDate()
				: new Date(new Date().getFullYear(), 11, 31);
		} else {
			const effectiveYear = new Date().getFullYear();
			startDate = new Date(effectiveYear, 0, 1);
			endDate = new Date(effectiveYear, 11, 31);
		}

		let priorProfitBalance = 0;

		// 1) Загрузим транзакции до начала периода
		const transactionsBefore = await this.prismaService.transaction.findMany({
			where: {
				date: { lt: startDate },
				type: { not: TransactionType.Transfer },
				// Дополнительная фильтрация по cashFlows/article может быть реализована дополнительно
			},
			include: {
				cashFlows: { include: { article: true } },
			},
		});

		// Расчет предыдущего баланса
		for (const tx of transactionsBefore) {
			let isAllExclude = true;
			for (const cf of tx.cashFlows) {
				if (cf.article?.category !== 'Exclude') {
					isAllExclude = false;
					break;
				}
			}
			if (isAllExclude) continue;

			if (projectId) {
				// Если передан projectId, для статей Revenue и DirectCosts суммируем только cashFlow с нужным projectId
				let txSum = 0;
				for (const cf of tx.cashFlows) {
					const cat = cf.article?.category;
					const sign = tx.type === 'Income' ? 1 : -1;
					if (cat === 'Revenue' || cat === 'DirectCosts') {
						if (cf.projectId === projectId) {
							txSum += sign * Number(cf.amount);
						}
					} else {
						txSum += sign * Number(cf.amount);
					}
				}
				priorProfitBalance += txSum;
			} else {
				// Стандартная логика
				if (tx.type === 'Income') {
					priorProfitBalance += Number(tx.amount);
				} else if (tx.type === 'Outcome') {
					priorProfitBalance -= Number(tx.amount);
				}
			}
		}

		// 2) Список месяцев 'YYYY-MM'
		const monthKeys: string[] = [];
		for (let m = 0; m < 12; m++) {
			const mm = (m + 1).toString().padStart(2, '0');
			monthKeys.push(`${startDate.getFullYear()}-${mm}`);
		}

		// 3) Загружаем транзакции в пределах периода (исключая Transfer)
		const transactions = await this.prismaService.transaction.findMany({
			where: {
				date: { gte: startDate, lte: endDate },
				type: { not: TransactionType.Transfer },
			},
			include: {
				cashFlows: {
					include: { article: true },
				},
			},
		});

		// 4) Загружаем все неархивированные статьи с subArticles
		const allArticles = await this.prismaService.financialArticle.findMany({
			where: { isArchived: false },
			include: { subArticles: true },
		});

		// 5) Формируем мапу для суммы по месяцам для каждой статьи
		type MonthSum = Record<string, number>;
		const articleMonthMap: Record<number, MonthSum> = {};
		for (const art of allArticles) {
			articleMonthMap[art.id] = {};
			for (const mk of monthKeys) {
				articleMonthMap[art.id][mk] = 0;
			}
		}

		// 6) Суммируем транзакции в articleMonthMap
		for (const tx of transactions) {
			const mm = (tx.date.getMonth() + 1).toString().padStart(2, '0');
			const yyyyMM = `${tx.date.getFullYear()}-${mm}`;
			if (!tx.cashFlows?.length) continue;

			for (const cf of tx.cashFlows) {
				const articleId = cf.articleId;
				if (!articleId) continue;
				const cat = cf.article?.category;
				const sign = tx.type === 'Income' ? 1 : -1;
				// Если передан projectId и статья относится к Revenue или DirectCosts – учитываем только cashFlow с нужным projectId
				if (projectId && (cat === 'Revenue' || cat === 'DirectCosts')) {
					if (cf.projectId !== projectId) continue;
					articleMonthMap[articleId][yyyyMM] += sign * Number(cf.amount);
				} else {
					// Для всех остальных категорий суммируем без фильтрации
					articleMonthMap[articleId][yyyyMM] += sign * Number(cf.amount);
				}
			}
		}

		// 6.1) Если передан projectId, то для всех категорий, кроме Revenue и DirectCosts,
		// делим сумму на количество проектов в заданном периоде
		if (projectId) {
			const projectsCount = await this.prismaService.project.count({
				where: {
					createdAt: { gte: startDate },
					deadline: { lte: endDate },
				},
			});
			// Чтобы не делить на 0
			const divisor = projectsCount > 0 ? projectsCount : 1;
			for (const art of allArticles) {
				// Определяем категорию статьи через mapCategory (предполагается, что в ней есть кейсы для 'Revenue' и 'DirectCosts')
				const catKey = art.category; // если необходимо – можно вызывать mapCategory(art.category, art.type)
				if (catKey !== 'Revenue' && catKey !== 'DirectCosts') {
					for (const mk of monthKeys) {
						articleMonthMap[art.id][mk] /= divisor;
					}
				}
			}
		}

		function mapCategory(
			cat: TransactionCategory,
			articleType: TransactionType,
		) {
			switch (cat) {
				case 'Revenue':
					return 'revenue';
				case 'DirectCosts':
					return 'direct_costs';
				case 'IndirectCosts':
					return 'indirect_costs';
				case 'BeforeNetProfit':
					return 'before_net_profit';
				case 'AfterNetProfit':
					return 'after_net_profit';
				case 'Other':
					return articleType === 'Income' ? 'other_income' : 'other_expense';
				case 'Exclude':
					return 'exclude';
				default:
					return 'other_expense';
			}
		}

		function buildArticleRow(
			article: FinancialArticle & { subArticles?: FinancialArticle[] },
			catKey: string,
		): PnLReportRowDataType {
			const rowMonths: Record<string, number> = {
				...articleMonthMap[article.id],
			};
			const childArticles = (article.subArticles || []).filter((child) => {
				return mapCategory(child.category, child.type) === catKey;
			});
			const childRows = childArticles.map((child) =>
				buildArticleRow(child, catKey),
			);
			// Суммируем значения подстрок в сумму родительской строки
			for (const ch of childRows) {
				for (const mk of monthKeys) {
					rowMonths[mk] += ch.months?.[mk] ?? 0;
				}
			}
			const total = Object.values(rowMonths).reduce((acc, v) => acc + v, 0);
			return {
				title: article.title,
				months: rowMonths,
				total,
				subRows: childRows,
			};
		}

		type CategoryKey =
			| 'revenue'
			| 'production_costs'
			| 'administrative_expenses'
			| 'commercial_expenses'
			| 'bank_service_fees'
			| 'before_net_profit'
			| 'after_net_profit'
			| 'other_income'
			| 'other_expense'
			| 'exclude'
			| 'direct_costs';

		const categoryRows: Record<
			CategoryKey,
			Omit<PnLReportRowDataType, 'months'> & { months: Record<string, number> }
		> = {
			revenue: {
				title: 'Выручка',
				icon: 'TrendingUp',
				months: {},
				subRows: [],
			},
			direct_costs: {
				title: 'Прямые затраты',
				icon: 'Factory',
				months: {},
				subRows: [],
			},
			production_costs: {
				title: 'Производственные расходы',
				icon: 'Factory',
				months: {},
				subRows: [],
			},
			administrative_expenses: {
				title: 'Управленческие расходы',
				months: {},
				subRows: [],
			},
			commercial_expenses: {
				title: 'Коммерческие расходы',
				months: {},
				subRows: [],
			},
			bank_service_fees: {
				title: 'Банковские услуги (Расходы)',
				icon: 'MinusCircle',
				months: {},
				subRows: [],
			},
			before_net_profit: {
				title: 'Расходы до чистой прибыли',
				icon: 'TrendingDown',
				months: {},
				subRows: [],
			},
			after_net_profit: {
				title: 'Расходы после чистой прибыли',
				icon: 'Coins',
				months: {},
				subRows: [],
			},
			other_income: {
				title: 'Прочие доходы',
				icon: 'PlusCircle',
				months: {},
				subRows: [],
			},
			other_expense: {
				title: 'Прочие расходы',
				icon: 'MinusCircle',
				months: {},
				subRows: [],
			},
			exclude: { title: 'Исключено из P&L', months: {}, subRows: [] },
		};

		// Инициализируем months в каждой категории
		for (const catKey of Object.keys(categoryRows) as CategoryKey[]) {
			for (const mk of monthKeys) {
				categoryRows[catKey].months[mk] = 0;
			}
			categoryRows[catKey].total = 0;
		}

		const rootArticles = allArticles.filter((a) => !a.parentId);

		for (const article of rootArticles) {
			const catKey = mapCategory(article.category, article.type) as CategoryKey;
			if (!categoryRows[catKey]) continue;
			const rootRow = buildArticleRow(article, catKey);
			categoryRows[catKey].subRows?.push(rootRow);
		}

		// 11) Функция для аккумулирования сумм по строкам категории
		function accumulateCategoryRow(catRow: PnLReportRowDataType) {
			for (const mk of monthKeys) {
				catRow.months[mk] = 0;
			}
			for (const rootArticle of catRow.subRows ?? []) {
				for (const mk of monthKeys) {
					catRow.months[mk] += rootArticle.months[mk] || 0;
				}
			}

			catRow.total = Object.values(catRow.months).reduce((a, b) => a + b, 0);
		}

		for (const catKey of Object.keys(categoryRows) as CategoryKey[]) {
			accumulateCategoryRow(categoryRows[catKey]);
		}

		// === Формирование итоговых строк отчёта (аналогично исходной логике) ===

		// 1) Выручка
		const revenueRow = categoryRows.revenue;
		// 2) Прямые затраты (DirectCosts) – если требуется, можно использовать categoryRows.direct_costs или production_costs
		const directCostsRow = categoryRows.direct_costs;
		// 3) Производственные расходы
		const productionRow = categoryRows.production_costs;
		// 4) Валовая прибыль (ВП)
		const grossProfitRow: PnLReportRowDataType = {
			title: 'Валовая прибыль (ВП)',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			grossProfitRow.months[mk] =
				(revenueRow.months[mk] ?? 0) + (productionRow.months[mk] ?? 0);
		}
		grossProfitRow.total = Object.values(grossProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 5) Рентабельность по ВП
		const grossMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ВП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const gp = grossProfitRow.months[mk];
			const rv = revenueRow.months[mk];
			grossMarginRow.months[mk] = rv !== 0 ? (gp / rv) * 100 : 0;
		}
		grossMarginRow.total =
			Object.values(grossMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		// 6) Косвенные расходы (объединяем коммерческие и управленческие)
		const cosvennyeRow: PnLReportRowDataType = {
			title: 'Косвенные расходы',
			icon: 'Briefcase',
			months: {},
			subRows: [
				categoryRows.commercial_expenses,
				categoryRows.administrative_expenses,
			],
		};
		function accumulateRow(root: PnLReportRowDataType) {
			root.months = {};
			for (const mk of monthKeys) {
				root.months[mk] = 0;
			}
			(function addSubtree(row: PnLReportRowDataType) {
				for (const mk of monthKeys) {
					root.months[mk] += row.months?.[mk] ?? 0;
				}
				row.subRows?.forEach(addSubtree);
			})(root);
			root.total = Object.values(root.months).reduce((a, b) => a + b, 0);
		}
		accumulateRow(cosvennyeRow);

		// 7) Операционная прибыль
		const operatingProfitRow: PnLReportRowDataType = {
			title: 'Операционная прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const gp = grossProfitRow.months[mk];
			const cv = cosvennyeRow.months[mk];
			operatingProfitRow.months[mk] = gp + cv;
		}
		operatingProfitRow.total = Object.values(operatingProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 8) Рентабельность по ОП
		const opMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ОП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const op = operatingProfitRow.months[mk];
			const rv = revenueRow.months[mk];
			opMarginRow.months[mk] = rv !== 0 ? (op / rv) * 100 : 0;
		}
		opMarginRow.total =
			Object.values(opMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		// 9) Прочие расходы и прочие доходы
		const otherExp = categoryRows.other_expense;
		const otherInc = categoryRows.other_income;

		// 10) Прибыль
		const profitRow: PnLReportRowDataType = {
			title: 'Прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const op = operatingProfitRow.months[mk];
			const oInc = otherInc.months[mk];
			const oExp = otherExp.months[mk];
			profitRow.months[mk] = op + oInc + oExp;
		}
		profitRow.total = Object.values(profitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 11) Рентабельность
		const profitMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const pr = profitRow.months[mk];
			const rv = revenueRow.months[mk];
			profitMarginRow.months[mk] = rv !== 0 ? (pr / rv) * 100 : 0;
		}
		profitMarginRow.total =
			Object.values(profitMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		// 12) Расходы до чистой прибыли
		const beforeNet = categoryRows.before_net_profit;

		// 13) Чистая прибыль
		const netProfitRow: PnLReportRowDataType = {
			title: 'Чистая прибыль',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			const pr = profitRow.months[mk];
			const bn = beforeNet.months[mk];
			netProfitRow.months[mk] = pr + bn;
		}
		netProfitRow.total = Object.values(netProfitRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 14) Рентабельность по ЧП
		const netMarginRow: PnLReportRowDataType = {
			title: 'Рентабельность по ЧП',
			isTotal: true,
			isPercentage: true,
			months: {},
			subRows: [],
			total: 0,
		};
		for (const mk of monthKeys) {
			const np = netProfitRow.months[mk];
			const rv = revenueRow.months[mk];
			netMarginRow.months[mk] = rv !== 0 ? (np / rv) * 100 : 0;
		}
		netMarginRow.total =
			Object.values(netMarginRow.months).reduce((acc, v) => acc + v, 0) / 12;

		// 15) Расходы после чистой прибыли
		const afterNet = categoryRows.after_net_profit;

		// 16) Финансовый результат периода
		const periodResultRow: PnLReportRowDataType = {
			title: 'Финансовый результат периода',
			isTotal: true,
			isBold: true,
			total: 0,
			months: {},
			subRows: [],
		};
		for (const mk of monthKeys) {
			periodResultRow.months[mk] =
				netProfitRow.months[mk] + afterNet.months[mk];
		}
		periodResultRow.total = Object.values(periodResultRow.months).reduce(
			(a, b) => a + b,
			0,
		);

		// 17) Накопленный финансовый результат (кумулятивно)
		const cumulativeResultRow: PnLReportRowDataType = {
			title: 'Накопленный финансовый результат',
			isBold: true,
			months: {},
			total: 0,
			subRows: [],
		};
		let cumul = priorProfitBalance;
		for (const mk of monthKeys) {
			cumul += periodResultRow.months[mk];
			cumulativeResultRow.months[mk] = cumul;
		}
		cumulativeResultRow.total = cumul;

		// Собираем итоговый массив данных отчёта
		const data: PnLReportRowDataType[] = [
			revenueRow,
			directCostsRow,
			productionRow,
			grossProfitRow,
			grossMarginRow,
			cosvennyeRow,
			operatingProfitRow,
			opMarginRow,
			// otherExp,
			otherInc,
			profitRow,
			profitMarginRow,
			beforeNet,
			netProfitRow,
			netMarginRow,
			// afterNet,
			periodResultRow,
			cumulativeResultRow,
		];

		return data;
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'incomes',
		summary: 'Доходы',
		validate: {
			response: {
				schema: IncomeOutcomeWidgetEntriesDto,
				name: 'IncomeOutcomeWidgetEntriesDto',
			},
			request: [
				{
					type: 'query',
					name: 'from',
					schema: Type.Optional(t.Date()),
				},
				{
					type: 'query',
					name: 'to',
					schema: Type.Optional(t.Date()),
				},
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getIncomes(from?: Date, to?: Date, projectId?: number) {
		const period = { from, to };
		const transactions = await this.getTransactions(period, {
			type: 'Income',
			cashFlows: { some: { projectId } },
		});
		const aggregateTransactions = this.aggregateTransactions(
			projectId
				? transactions.map((t) => ({
						...t,
						amount: t.cashFlows.reduce(
							(a, b) => a.add(b.amount),
							new Prisma.Decimal(0),
						),
					}))
				: transactions,
			period,
		);
		return mapIncomeOutcomeWidgetEntriesDto(aggregateTransactions);
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'outcomes',
		summary: 'Расходы',
		validate: {
			response: {
				schema: IncomeOutcomeWidgetEntriesDto,
				name: 'IncomeOutcomeWidgetEntriesDto',
			},
			request: [
				{
					type: 'query',
					name: 'from',
					schema: Type.Optional(t.Date()),
				},
				{
					type: 'query',
					name: 'to',
					schema: Type.Optional(t.Date()),
				},
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getOutcomes(from?: Date, to?: Date, projectId?: number) {
		const period = { from, to };
		const transactions = await this.getTransactions(period, {
			type: 'Outcome',
			cashFlows: { some: { projectId } },
		});
		const aggregateTransactions = this.aggregateTransactions(
			projectId
				? transactions.map((t) => ({
						...t,
						amount: t.cashFlows.reduce(
							(a, b) => a.add(b.amount),
							new Prisma.Decimal(0),
						),
					}))
				: transactions,
			period,
		);
		return mapIncomeOutcomeWidgetEntriesDto(aggregateTransactions);
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'balance',
		summary: 'Баланс',
		validate: {
			response: {
				schema: BalanceDto,
				name: 'BalanceDto',
			},
		},
	})
	async getBalance() {
		const transactions = await this.getTransactions();
		const financialAccounts =
			await this.prismaService.financialAccount.findMany({
				select: { initialBalance: true },
			});

		return mapBalanceDto(
			transactions
				.reduce(
					(a, b) =>
						b.type === 'Income' ? a.plus(b.amount) : a.minus(b.amount),
					new Decimal(0),
				)
				.add(
					financialAccounts.reduce(
						(a, b) => a.add(b.initialBalance),
						new Decimal(0),
					),
				),
		);
	}

	private aggregateTransactions(
		transactions: { date: Date; amount: Decimal }[],
		period: { from?: Date; to?: Date },
	): {
		total: Decimal;
		data: { date: Date; value: Decimal }[];
	} {
		let total = new Decimal(0);
		const map = new Map<string, Decimal>();

		if (!period.to || !period.from) {
			const { minDate, maxDate } = transactions.reduce(
				(acc, transaction) => {
					const date = transaction.date;
					return {
						minDate: date < acc.minDate ? date : acc.minDate,
						maxDate: date > acc.maxDate ? date : acc.maxDate,
					};
				},
				{ minDate: transactions[0].date, maxDate: transactions[0].date },
			);
			period.from = minDate;
			period.to = maxDate;
		}

		for (
			let date = new Date(period.from);
			date <= period.to;
			date.setDate(date.getDate() + 1)
		) {
			const dateKey = date.toISOString().split('T')[0];
			map.set(dateKey, new Decimal(0));
		}

		for (const transaction of transactions) {
			const dateKey = transaction.date.toISOString().split('T')[0];

			if (map.has(dateKey)) {
				const value = map.get(dateKey) || new Decimal(0);
				map.set(dateKey, value.plus(transaction.amount));
			}

			total = total.plus(transaction.amount);
		}

		return {
			total,
			data: Array.from(map.entries()).map(([date, value]) => ({
				date: new Date(date),
				value,
			})),
		};
	}

	private async getTransactions(
		period?: Period,
		where?: Prisma.TransactionWhereInput,
	) {
		return this.prismaService.transaction.findMany({
			where: {
				date: period ? { gte: period.from, lte: period.to } : undefined,
				...where,
			},
			select: { date: true, type: true, amount: true, cashFlows: true },
			orderBy: { date: 'asc' },
		});
	}
}
