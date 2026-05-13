'use client';
import dayjs from '@/lib/dayjs';
import { useGetIncomes, useGetOutcomes } from '@manage-easy/sdk/hooks/finances';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { formatPrice } from '@manage-easy/utils';
import dynamic from 'next/dynamic';
import { SimpleNumberWidget } from './base/simple-number';

const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

type FinanceDataItem = {
	date: Date;
	value: number;
};

export function BalanceChartWidget({
	className,
	projectId,
}: {
	className?: string;
	projectId?: number;
}) {
	const { data: project } = useGetProject(projectId as number, {
		query: {
			enabled: !!projectId,
			select: (data) => ({
				createdAt: data.createdAt,
				realDeadline: data.realDeadline,
			}),
		},
	});
	const { data: incomesData } = useGetIncomes(
		{
			from: project?.createdAt || dayjs().utc().startOf('month').toDate(),
			to: project?.realDeadline || dayjs().utc().endOf('month').toDate(),
			projectId,
		},
		{
			query: {
				select: (data) => ({
					total: data.total,
					data: data.data.map((item) => ({
						date: new Date(item.date),
						value: item.value,
					})) as FinanceDataItem[],
				}),
			},
		},
	);

	const { data: outcomesData } = useGetOutcomes(
		{
			from: project?.createdAt || dayjs().utc().startOf('month').toDate(),
			to: project?.realDeadline || dayjs().utc().endOf('month').toDate(),
			projectId,
		},
		{
			query: {
				select: (data) => ({
					total: data.total,
					data: data.data.map((item) => ({
						date: new Date(item.date),
						value: item.value,
					})) as FinanceDataItem[],
				}),
			},
		},
	);

	const balance = (incomesData?.total ?? 0) - (outcomesData?.total ?? 0);

	return (
		<SimpleNumberWidget
			className={className}
			title="Баланс"
			value={formatPrice(balance)}
			subtitle={`Поступления: ${formatPrice(incomesData?.total ?? 0)} · Расходы: ${formatPrice(outcomesData?.total ?? 0)}`}
		>
			<BalanceChart
				incomes={incomesData?.data || []}
				outcomes={outcomesData?.data || []}
			/>
		</SimpleNumberWidget>
	);
}

function BalanceChart({
	incomes,
	outcomes,
}: {
	incomes: FinanceDataItem[];
	outcomes: FinanceDataItem[];
}) {
	const incomeSeries = incomes.map((item) => ({
		x: dayjs(item.date).startOf('day').toDate(),
		y: item.value,
	}));

	const outcomeSeries = outcomes.map((item) => ({
		x: dayjs(item.date).startOf('day').toDate(),
		y: -item.value,
	}));

	const options = {
		chart: {
			type: 'area' as const,
			height: 94,
			stacked: false,
			sparkline: { enabled: true },
			toolbar: { show: false },
		},
		dataLabels: { enabled: false },
		stroke: {
			curve: 'smooth' as const,
			width: 2,
			dashArray: [0, 3],
		},
		fill: {
			type: 'gradient' as const,
			gradient: {
				shadeIntensity: 1,
				opacityFrom: 0.7,
				opacityTo: 0.4,
				stops: [0, 90, 100],
			},
		},
		colors: ['#3761e9', '#ff7188'],
		xaxis: {
			type: 'datetime' as const,
			labels: { show: false },
			axisBorder: { show: false },
			axisTicks: { show: false },
		},
		yaxis: {
			labels: { show: false },
			min: Math.min(...outcomeSeries.map((item) => item.y), 0),
			max: Math.max(...incomeSeries.map((item) => item.y), 0),
		},
		tooltip: {
			shared: true,
			intersect: false,
			x: {
				formatter: (val: number) => dayjs(val).format('DD MMM YYYY'),
			},
			y: {
				formatter: (val: number) => formatPrice(Math.abs(val)),
			},
		},
		legend: { show: false },
		grid: { show: false },
		markers: { size: 0 },
	};

	const series = [
		{ name: 'Поступления', data: incomeSeries },
		{ name: 'Расходы', data: outcomeSeries },
	];

	return (
		<Chart
			options={options}
			series={series}
			type="area"
			height={94}
			width="100%"
		/>
	);
}
