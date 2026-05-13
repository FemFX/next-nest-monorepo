'use client';
import dayjs from '@/lib/dayjs';
import { useGetIncomes, useGetOutcomes } from '@manage-easy/sdk/hooks/finances';
import { formatPrice } from '@manage-easy/utils';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

export function useProfit() {
	const { data: incomes } = useGetIncomes({
		from: dayjs().utc().startOf('month').toDate(),
		to: dayjs().utc().endOf('month').toDate(),
	});
	const { data: outcomes } = useGetOutcomes({
		from: dayjs().utc().startOf('month').toDate(),
		to: dayjs().utc().endOf('month').toDate(),
	});

	if (!incomes || !outcomes) {
		return null;
	}

	function groupByDate(
		data: { date: number | string | Date; value: number }[],
	) {
		return data.reduce(
			(acc, item) => {
				const date = dayjs(item.date).format('YYYY-MM-DD');
				acc[date] = (acc[date] || 0) + item.value;
				return acc;
			},
			{} as Record<string, number>,
		);
	}

	const incomesByDate = groupByDate(incomes.data);
	const outcomesByDate = groupByDate(outcomes.data);

	let cumulativeProfit = 0;
	const data = Array.from(
		new Set([...Object.keys(incomesByDate), ...Object.keys(outcomesByDate)]),
	)
		.sort()
		.map((date) => {
			const income = incomesByDate[date] || 0;
			const outcome = outcomesByDate[date] || 0;
			cumulativeProfit += income - outcome;
			return { date, profit: cumulativeProfit };
		});

	const total = incomes.total - outcomes.total;

	return {
		total: total < 0 ? 0 : total,
		data: data.map((item) => ({
			x: new Date(item.date),
			y: item.profit < 0 ? 0 : item.profit,
		})),
	};
}

export function ProfitWidgetValue() {
	const data = useProfit();

	return formatPrice(data?.total ?? 0);
}

export function ProfitWidgetChart() {
	const data = useProfit();

	if (!data) {
		return null;
	}

	return (
		<Chart
			className="apexcharts-canvas apexcharts-theme-light w-full"
			options={{
				chart: {
					type: 'area',
					height: 94,
					sparkline: {
						enabled: true,
					},
				},
				stroke: {
					curve: 'smooth',
					width: 2,
				},
				fill: {
					type: 'gradient',
					gradient: {
						shade: 'light',
						type: 'vertical',
						shadeIntensity: 1,
						opacityFrom: 0.4,
						opacityTo: 0.4,
						stops: [0, 90, 100],
					},
				},
				tooltip: {
					enabled: true,
					x: {
						formatter: (val) => dayjs(val).format('DD MMM YYYY'),
					},
					y: {
						formatter: (val) => formatPrice(val),
					},
					marker: {
						show: false,
					},
				},
				colors: ['#35d3ac'],
				xaxis: {
					type: 'datetime',
					labels: {
						show: false,
					},
				},
				yaxis: {
					min: 0,
					labels: {
						show: false,
					},
				},
				grid: {
					show: false,
				},
				legend: {
					show: false,
				},
				markers: {
					size: 0,
				},
			}}
			series={[{ name: 'Прибыль', data: data.data }]}
			type="area"
			height={94}
			width="100%"
		/>
	);
}
