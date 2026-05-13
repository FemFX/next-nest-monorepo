import { PrismaClient } from '@prisma/client';

export async function seedFinanceArticles(prisma: PrismaClient) {
	// I. Выручка
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Revenue',
			kind: 'Operational',
			title: 'Основные услуги',
			description: 'Главные направления, формирующие выручку',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Income',
							category: 'Revenue',
							kind: 'Operational',
							title: 'Строительство ИЖС',
							description:
								'Выручка от строительства индивидуальных жилых домов',
						},
						{
							type: 'Income',
							category: 'Revenue',
							kind: 'Operational',
							title: 'Архитектурное проектирование',
							description: 'Выручка от архитектурных и проектных работ',
						},
					],
				},
			},
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Revenue',
			kind: 'Operational',
			title: 'Дополнительные услуги',
			description: 'Дополнительные услуги, предлагаемые клиентам',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Income',
							category: 'Revenue',
							kind: 'Operational',
							title: 'Геологические изыскания',
							description: 'Выручка от геологических исследований на объектах',
						},
						{
							type: 'Income',
							category: 'Revenue',
							kind: 'Operational',
							title: 'Выезд инженера',
							description: 'Оплата за консультативный выезд и осмотр объекта',
						},
					],
				},
			},
		},
	});
	// II. Себестоимость реализованных услуг (производственные расходы)
	const resourceCosts = await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Ресурсы',
			description: 'Затраты на материалы и ресурсы для проектов',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			parentId: resourceCosts.id,
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Прямые ресурсы',
			description:
				'Материалы, непосредственно используемые в строительстве/услугах',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			parentId: resourceCosts.id,
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Косвенные ресурсы',
			description:
				'Ресурсы, косвенно связанные с производством (например, электричество)',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Коммунальные услуги (объект)',
							description:
								'Оплата воды, отопления, электричества для стройплощадки',
						},
					],
				},
			},
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Логистика',
			description:
				'Транспортные и складские расходы, связанные с производством',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Прямой труд (зарплата)',
			description:
				'Оплата труда сотрудников, занятых непосредственно на проекте',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Бригады (процент)',
							description: 'Процентная оплата рабочих бригад на объекте',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Оплата субподрядных организаций',
							description: 'Расходы на привлечение сторонних субподрядчиков',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Прораб (процент)',
							description: 'Процентная оплата труда прораба на объекте',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Технадзор (процент)',
							description: 'Расходы на внутренний технадзор',
						},
					],
				},
			},
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'DirectCosts',
			kind: 'Operational',
			title: 'Прочие прямые затраты',
			description:
				'Дополнительные расходы, напрямую связанные с реализацией проектов',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Оплата простоев',
							description: 'Расходы за время простоя оборудования или бригад',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Надбавки за особые условия труда',
							description:
								'Дополнительные выплаты за работу в сложных условиях',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Консервирование объекта',
							description:
								'Защита и поддержание объекта в случае приостановки работ',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Подготовка к эксплуатации',
							description: 'Финальная уборка и сдача объекта в эксплуатацию',
						},
						{
							type: 'Outcome',
							category: 'DirectCosts',
							kind: 'Operational',
							title: 'Спецодежда и СИЗ',
							description: 'Затраты на средства индивидуальной защиты и форму',
						},
					],
				},
			},
		},
	});
	// III. Операционные (косвенные) расходы
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'IndirectCosts',
			kind: 'Operational',
			title: 'Административные расходы',
			description:
				'Затраты на общее управление и административное обеспечение компании',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'ФОТ администрации',
							description: 'Зарплаты управленцев и административного персонала',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Расходы на офис',
							description:
								'Аренда, содержание, коммунальные платежи офисных помещений',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Банковское обслуживание',
							description:
								'Комиссии и платежи за обслуживание счетов и услуг банка',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Услуги связи (телефония, интернет)',
							description: 'Расходы на связь, интернет и прочие коммуникации',
						},
					],
				},
			},
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'IndirectCosts',
			kind: 'Operational',
			title: 'Коммерческие расходы',
			description: 'Затраты, направленные на привлечение и удержание клиентов',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Реклама и маркетинг',
							description: 'Стоимость рекламных кампаний, маркетинговых акций',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Промо-материалы',
							description:
								'Расходы на изготовление и распространение промо-материалов',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Командировочные расходы',
							description:
								'Поездки к клиентам, участие в выставках, показ объектов',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Комиссионные',
							description: 'Агентские вознаграждения и комиссионные от продаж',
						},
					],
				},
			},
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'IndirectCosts',
			kind: 'Operational',
			title: 'Общепроизводственные расходы',
			description:
				'Расходы, связанные с общей производственной инфраструктурой',
			subArticles: {
				createMany: {
					data: [
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Информационные системы',
							description: 'ERP, CRM и другие системы, включая ИТ-поддержку',
						},
						{
							type: 'Outcome',
							category: 'IndirectCosts',
							kind: 'Operational',
							title: 'Содержание склада',
							description:
								'Аренда и обслуживание складских помещений и площадок',
						},
					],
				},
			},
		},
	});
	// IV. Прочие доходы
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Other',
			kind: 'Operational',
			title: 'Продажа остатков (доход)',
			description: 'Доход от реализации излишков материалов или продукции',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Other',
			kind: 'Operational',
			title: 'Субаренда офиса (доход)',
			description: 'Выручка от сдачи части офисных помещений в субаренду',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Other',
			kind: 'Operational',
			title: 'Субаренда техники (доход)',
			description: 'Выручка от сдачи строительной или другой техники в аренду',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Other',
			kind: 'Operational',
			title: 'Процентные доходы',
			description:
				'Доходы от процентов по депозитам, займам и финансовым инструментам',
		},
	});
	// V. Прочие расходы
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'Other',
			kind: 'Operational',
			title: 'Штрафы и пени',
			description: 'Санкции, судебные издержки и другие штрафные выплаты',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'Other',
			kind: 'Operational',
			title: 'Возвраты клиентам',
			description:
				'Компенсации, возвраты денежных средств и аналогичные расходы',
		},
	});
	// VI. Расходы до чистой прибыли
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'BeforeNetProfit',
			kind: 'Operational',
			title: 'Амортизация',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'BeforeNetProfit',
			kind: 'Operational',
			title: 'Оплата процентов (расход)',
			description: 'Расходы по выплате процентов по кредитам, займам и лизингу',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'BeforeNetProfit',
			kind: 'Operational',
			title: 'Налог на прибыль',
			description: 'Начисляемый налог на прибыль компании',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'BeforeNetProfit',
			kind: 'Operational',
			title: 'Прочие налоги',
			description: 'Налог на имущество, транспорт и прочие аналогичные платежи',
		},
	});
	// VII. Распределение чистой прибыли
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'AfterNetProfit',
			kind: 'Financial',
			title: 'Выплаты топ-менеджменту',
			description: 'Зарплаты, бонусы и др. вознаграждения руководству',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'AfterNetProfit',
			kind: 'Financial',
			title: 'Выплата дивидендов',
			description: 'Распределение прибыли между собственниками',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'AfterNetProfit',
			kind: 'Investment',
			title: 'Реинвестирование (развитие)',
			description: 'Инвестиции в расширение, модернизацию и новые проекты',
		},
	});
	// VIII. Прочие операции (не отражаются в отчёте о прибылях и убытках)
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Exclude',
			kind: 'Financial',
			title: 'Получение тела кредита',
			description: 'Операции по получению основного долга (кредит, заём)',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'Exclude',
			kind: 'Financial',
			title: 'Возврат тела кредита',
			description: 'Операции по погашению основного долга (кредит, заём)',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Income',
			category: 'Exclude',
			kind: 'Financial',
			title: 'Ввод собственных средств',
			description:
				'Внесение средств учредителей, дополнительный капитал и займы',
		},
	});
	await prisma.financialArticle.create({
		data: {
			type: 'Outcome',
			category: 'Exclude',
			kind: 'Financial',
			title: 'Вывод собственных средств',
			description: 'Изъятие средств учредителями, возврат займов владельцам',
		},
	});
}
