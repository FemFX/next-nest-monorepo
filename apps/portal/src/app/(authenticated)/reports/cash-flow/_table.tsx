'use client';
import dayjs from '@/lib/dayjs';
import {
	ExpandedState,
	createColumnHelper,
	flexRender,
	getCoreRowModel,
	getExpandedRowModel,
	useReactTable,
} from '@gravity-ui/table/tanstack';
import { ArrowToggle, Button } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetCashFlowReport } from '@manage-easy/sdk/hooks/finances';
import {
	CashFlowReportItem,
	GetCashFlowReportResponse,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { ArrowLeftRight, TrendingDown, TrendingUp } from 'lucide-react';
import { parseAsInteger, useQueryState } from 'nuqs';
import { ReactNode, useMemo, useState } from 'react';

function formatValue(
	value: number | undefined,
	isPercentage = false,
	isTransfer = false,
) {
	if (typeof value !== 'number') return '-';

	return (
		<span
			className={cn('font-bold', {
				'text-green-700': value > 0 && !isTransfer,
				'text-red-600': value < 0 && !isTransfer,
				'text-blue-600': isTransfer,
			})}
		>
			{isPercentage ? `${value}%` : formatPrice(value)}
		</span>
	);
}

type RowDataType = {
	title: string;
	icon?: ReactNode;
	isTotal?: boolean;
	isTransfer?: boolean;
	isBold?: boolean;
	isPercentage?: boolean;
	months?: Record<string, number>;
	total?: number;
	subRows?: RowDataType[];
};

// const data: RowDataType[] = [
// 	{
// 		title: 'Денег на начало периода',
// 		isTotal: true,
// 		isBold: true,
// 		months: {
// 			'2024-01': 0,
// 			'2024-02': 13200000,
// 			'2024-03': 24630000,
// 			'2024-04': 31630000,
// 			'2024-05': 79630000,
// 			'2024-06': 97675000,
// 			'2024-07': 109330000,
// 			'2024-08': 109075000,
// 			'2024-09': 128982900,
// 			'2024-10': 132382900,
// 			'2024-11': 147382900,
// 			'2024-12': 172382900,
// 		},
// 		subRows: [],
// 	},
// 	//
// 	{
// 		title: 'Поступления',
// 		isTotal: false,
// 		icon: <TrendingUp size={16} />,
// 		months: {
// 			'2024-01': 15000000,
// 			'2024-02': 25000000,
// 			'2024-03': 45000000,
// 			'2024-04': 56000000,
// 			'2024-05': 42000000,
// 			'2024-06': 24055000,
// 			'2024-07': 0,
// 			'2024-08': 26500000,
// 			'2024-09': 3500000,
// 			'2024-10': 20000000,
// 			'2024-11': 25000000,
// 			'2024-12': 0,
// 		},
// 		total: 282055000,
// 		subRows: [
// 			{
// 				title: 'Продажа товаров',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Оказание услуг',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 15000000,
// 					'2024-02': 25000000,
// 					'2024-03': 45000000,
// 					'2024-04': 38500000,
// 					'2024-05': 42000000,
// 					'2024-06': 24055000,
// 					'2024-07': 16500000,
// 					'2024-08': 26500000,
// 					'2024-09': 3500000,
// 					'2024-10': 0,
// 					'2024-11': 25000000,
// 					'2024-12': 0,
// 				},
// 				total: 261055000,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Получение кредита',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 20000000,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 20000000,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Нераспределенные',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Проценты к получению',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Прочий доход',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 1000000,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 1000000,
// 				subRows: [],
// 			},
// 		],
// 	},
// 	{
// 		title: 'Списания',
// 		isTotal: false,
// 		icon: <TrendingDown size={16} />,
// 		months: {
// 			'2024-01': -1800000,
// 			'2024-02': -13570000,
// 			'2024-03': -38000000,
// 			'2024-04': -8000000,
// 			'2024-05': -23955000,
// 			'2024-06': -12400000,
// 			'2024-07': -255000,
// 			'2024-08': -6592100,
// 			'2024-09': -100000,
// 			'2024-10': -5000000,
// 			'2024-11': 0,
// 			'2024-12': 0,
// 		},
// 		total: -109672100,
// 		subRows: [
// 			{
// 				title: 'Товары, сырье и материалы',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': -13570000,
// 					'2024-03': -38000000,
// 					'2024-04': 0,
// 					'2024-05': -15000000,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': -6557000,
// 					'2024-09': 0,
// 					'2024-10': -5000000,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: -78127000,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Доставка',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': -35100,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: -35100,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Подрядные работы',
// 				isTotal: false,
// 				months: {
// 					'2024-01': -1800000,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': -8000000,
// 					'2024-05': -8955000,
// 					'2024-06': -12400000,
// 					'2024-07': -255000,
// 					'2024-08': 0,
// 					'2024-09': -100000,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: -31510000,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Командировки',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Реклама',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Зарплата',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [
// 					{
// 						title: 'Зарплата',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 					{
// 						title: 'Налоги с зарплаты',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 				],
// 			},
// 			{
// 				title: 'Офис',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [
// 					{
// 						title: 'Аренда',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 					{
// 						title: 'Интернет и связь',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 					{
// 						title: 'Оборудование',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 					{
// 						title: 'Прочее',
// 						isTotal: false,
// 						months: {
// 							'2024-01': 0,
// 							'2024-02': 0,
// 							'2024-03': 0,
// 							'2024-04': 0,
// 							'2024-05': 0,
// 							'2024-06': 0,
// 							'2024-07': 0,
// 							'2024-08': 0,
// 							'2024-09': 0,
// 							'2024-10': 0,
// 							'2024-11': 0,
// 							'2024-12': 0,
// 						},
// 						total: 0,
// 						subRows: [],
// 					},
// 				],
// 			},
// 			{
// 				title: 'Бухгалтерия',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Банковские услуги',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Амортизация оборудования',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Выплата кредита',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Расходы на выплату дивидендов',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Возвраты клиентам',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Проценты к уплате',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Налог на прибыль',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Дивиденды, прибыль',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Нераспределенные (списание)',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 			{
// 				title: 'Расходы на услуги банков',
// 				isTotal: false,
// 				months: {
// 					'2024-01': 0,
// 					'2024-02': 0,
// 					'2024-03': 0,
// 					'2024-04': 0,
// 					'2024-05': 0,
// 					'2024-06': 0,
// 					'2024-07': 0,
// 					'2024-08': 0,
// 					'2024-09': 0,
// 					'2024-10': 0,
// 					'2024-11': 0,
// 					'2024-12': 0,
// 				},
// 				total: 0,
// 				subRows: [],
// 			},
// 		],
// 	},
// 	{
// 		title: 'Переводы между счетами',
// 		isTotal: false,
// 		isTransfer: true,
// 		icon: <ArrowLeftRight size={16} />,
// 		months: {
// 			'2024-01': 2000000,
// 			'2024-02': 0,
// 			'2024-03': 0,
// 			'2024-04': 0,
// 			'2024-05': 0,
// 			'2024-06': 0,
// 			'2024-07': 15000000,
// 			'2024-08': 0,
// 			'2024-09': 15000000,
// 			'2024-10': 0,
// 			'2024-11': 0,
// 			'2024-12': 20000000,
// 		},
// 		total: 52000000,
// 		subRows: [],
// 	},
//
// 	{
// 		title: 'Изменение денег за период',
// 		isTotal: true,
// 		isBold: true,
// 		months: {
// 			'2024-01': 13200000,
// 			'2024-02': 11430000,
// 			'2024-03': 7000000,
// 			'2024-04': 48000000,
// 			'2024-05': 18045000,
// 			'2024-06': 11655000,
// 			'2024-07': -255000,
// 			'2024-08': 19907900,
// 			'2024-09': 3400000,
// 			'2024-10': 15000000,
// 			'2024-11': 25000000,
// 			'2024-12': 0,
// 		},
// 		subRows: [],
// 		total: 172382900,
// 	},
// 	//
//
// 	{
// 		title: 'Денег на конец периода',
// 		isBold: true,
// 		months: {
// 			'2024-01': 13200000,
// 			'2024-02': 24630000,
// 			'2024-03': 31630000,
// 			'2024-04': 79630000,
// 			'2024-05': 97675000,
// 			'2024-06': 109330000,
// 			'2024-07': 109075000,
// 			'2024-08': 128982900,
// 			'2024-09': 132382900,
// 			'2024-10': 147382900,
// 			'2024-11': 172382900,
// 			'2024-12': 172382900,
// 		},
// 		subRows: [],
// 	},
// ];

declare module '@tanstack/react-table' {
	// @ts-ignore
	interface ColumnMeta<TData extends RowDataType, TValue> {
		isMonth?: boolean;
		isTotalColumn?: boolean;
	}
}

const columnHelper = createColumnHelper<RowDataType>();

function mapSubItem(item: CashFlowReportItem): RowDataType {
	return {
		...item,
		subRows: item.subRows?.map(mapSubItem),
		months: item.months as Record<string, number>,
		icon:
			item.icon === 'TrendingUp' ? (
				<TrendingUp size={16} />
			) : item.icon === 'TrendingDown' ? (
				<TrendingDown size={16} />
			) : item.icon === 'ArrowLeftRight' ? (
				<ArrowLeftRight size={16} />
			) : undefined,
	};
}

function mapItem(item: GetCashFlowReportResponse[number]): RowDataType {
	return {
		...item,
		subRows: item.subRows?.map(mapSubItem),
		months: item.months as Record<string, number>,
		icon:
			item.icon === 'TrendingUp' ? (
				<TrendingUp size={16} />
			) : item.icon === 'TrendingDown' ? (
				<TrendingDown size={16} />
			) : item.icon === 'ArrowLeftRight' ? (
				<ArrowLeftRight size={16} />
			) : undefined,
	};
}

export function CashFlowTable() {
	const currentYear = new Date().getFullYear();
	const [selectedYear] = useQueryState(
		'year',
		parseAsInteger.withDefault(currentYear),
	);

	const { data } = useGetCashFlowReport({
		year: selectedYear,
	});

	return (
		<CashFlowTableInner data={data?.map(mapItem) ?? []} year={selectedYear} />
	);
}

export function CashFlowTableInner({
	data,
	year,
}: { data: RowDataType[]; year: number }) {
	const [expanded, setExpanded] = useState<ExpandedState>({
		'1': true,
	});

	const columns = useMemo(
		() => [
			// Столбец "Статья"
			columnHelper.accessor('title', {
				header: 'Статья',
				cell: ({ row, getValue }) => {
					const canExpand = row.getCanExpand();
					const toggleExpand = row.getToggleExpandedHandler();
					const isExpanded = row.getIsExpanded();

					const indent = row.depth * 32;

					if (row.depth === 0 && canExpand) {
						return (
							<div
								className="flex items-center gap-2"
								style={{ marginLeft: row.original.icon ? indent : indent + 20 }}
							>
								{row.original.icon}
								<span className={row.original.isBold ? 'font-bold' : undefined}>
									{getValue()}
								</span>
								<Button
									className="flex size-[24px]! items-center justify-center ml-auto"
									size="xs"
									type="button"
									view="flat-secondary"
									onClick={toggleExpand}
								>
									<ArrowToggle direction={isExpanded ? 'bottom' : 'left'} />
								</Button>
							</div>
						);
					}

					return (
						<div
							className="flex items-center gap-2"
							style={{ marginLeft: indent }}
						>
							{row.original.icon}
							{canExpand && (
								<Button
									className="flex size-[24px]! items-center justify-center"
									size="xs"
									type="button"
									view="flat-secondary"
									onClick={toggleExpand}
								>
									<ArrowToggle direction={isExpanded ? 'bottom' : 'right'} />
								</Button>
							)}
							<span className={row.original.isBold ? 'font-bold' : undefined}>
								{getValue()}
							</span>
						</div>
					);
				},
			}),
			// Далее столбцы месяцев
			// Массив ключей: "2024-01", "2024-02", ... "2024-12"
			...Array.from({ length: 12 }, (_, index) => {
				const date = dayjs(`${year}-${String(index + 1).padStart(2, '0')}`);
				const monthLabel = date.format('MMM YYYY').replace('.', '');

				return {
					key: `${year}-${date.format('MM')}`,
					label: `${monthLabel.charAt(0).toUpperCase()}${monthLabel.slice(1)}`,
				};
			}).map(({ key, label }) =>
				columnHelper.accessor((row) => row.months?.[key], {
					id: key,
					header: label,
					cell: (info) =>
						formatValue(
							info.getValue(),
							info.row.original.isPercentage,
							info.row.original.isTransfer,
						),
					meta: { isMonth: true },
				}),
			),
			// И последний столбец "Сальдо"
			columnHelper.accessor('total', {
				header: 'Сальдо',
				cell: (info) => formatValue(info.getValue()),
				meta: { isTotalColumn: true },
			}),
		],
		[year],
	);

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
		state: { expanded },
		onExpandedChange: setExpanded,
		getSubRows: (row) => row.subRows,
	});

	const rows = table.getRowModel().rows;

	return (
		<div className="w-full h-full overflow-auto rounded-[16px] border border-gray-300 bg-white">
			<table className="w-full table-fixed border-collapse">
				<thead>
					{table.getHeaderGroups().map((headerGroup) => (
						<tr key={headerGroup.id} className="border-b-2 border-gray-300">
							{headerGroup.headers.map((header, index) => {
								const isRight =
									header.column.columnDef.meta?.isMonth ||
									header.column.columnDef.meta?.isTotalColumn;

								const isFirst = index === 0;
								const isLast = index === headerGroup.headers.length - 1;

								return (
									<th
										key={header.id}
										className={cn(
											'px-1 py-2 bg-white text-[12px] font-medium text-gray-900 border-b border-gray-300 sticky top-0',
											{
												'w-[100px]': !(isFirst || isLast),
												'z-20': isFirst || isLast,
												'left-0 w-[270px] pl-4': isFirst,
												'right-0 w-[130px] pr-4': isLast,
												'text-right': isRight,
												'text-left': !isRight,
											},
										)}
									>
										{!header.isPlaceholder
											? flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)
											: null}
									</th>
								);
							})}
						</tr>
					))}
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							key={row.id}
							className={cn({
								'bg-[#f1f3f9]': row.original.isTotal,
								'sticky bottom-0 z-20 bg-white': rows.length === index + 1,
							})}
						>
							{row.getVisibleCells().map((cell, cellIndex) => {
								const isRight =
									cell.column.columnDef.meta?.isMonth ||
									cell.column.columnDef.meta?.isTotalColumn;

								const isFirstCell = cellIndex === 0;
								const isLastCell =
									cellIndex === row.getVisibleCells().length - 1;

								return (
									<td
										key={cell.id}
										className={cn(
											'px-1 py-2 text-[12px] border border-[#e7ecf1]',
											{
												'bg-white':
													(isFirstCell || isLastCell) && !row.original.isTotal,
												'bg-[#f1f3f9]':
													(isFirstCell || isLastCell) && row.original.isTotal,
												'w-[100px] group-hover:bg-transparent!': !(
													isFirstCell || isLastCell
												),
												'sticky z-10': isFirstCell || isLastCell,
												'left-0 w-[270px] pl-4': isFirstCell,
												'right-0 w-[130px] pr-4': isLastCell,
												'text-right': isRight,
												'text-left': !isRight,
											},
										)}
									>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</td>
								);
							})}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
