'use client';
import dayjs from '@/lib/dayjs';
import { useGetIncomes, useGetOutcomes } from '@manage-easy/sdk/hooks/finances';
import dynamic from 'next/dynamic';
const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

export function useProfitability() {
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

	let cumulativeIncome = 0;
	let cumulativeOutcome = 0;

	const data = Array.from(
		new Set([...Object.keys(incomesByDate), ...Object.keys(outcomesByDate)]),
	)
		.sort()
		.map((date) => {
			cumulativeIncome += incomesByDate[date] || 0;
			cumulativeOutcome += outcomesByDate[date] || 0;
			const profit = cumulativeIncome - cumulativeOutcome;
			if (profit < 0) {
				return {
					date,
					profitability: 0,
				};
			}

			return {
				date,
				profitability: cumulativeIncome ? (profit / cumulativeIncome) * 100 : 0,
			};
		});

	const total = cumulativeIncome
		? ((cumulativeIncome - cumulativeOutcome) / cumulativeIncome) * 100
		: 0;

	return {
		total: total < 0 ? 0 : total,
		data: data.map((item) => ({
			x: new Date(item.date),
			y: item.profitability,
		})),
	};
}

export function ProfitabilityWidgetValue() {
	const data = useProfitability();

	return <>{(data?.total ?? 0).toFixed(2)}%</>;
}

export function ProfitabilityWidgetChart() {
	const data = useProfitability();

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
						formatter: (val) => `${val.toFixed(2)}%`,
					},
					marker: {
						show: false,
					},
				},
				colors: ['#a051c4'],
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
			series={[{ name: 'Рентабельность', data: data.data }]}
			type="area"
			height={94}
			width="100%"
		/>
	);
}
