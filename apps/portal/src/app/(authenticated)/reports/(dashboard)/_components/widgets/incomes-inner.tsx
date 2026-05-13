'use client';
import dayjs from '@/lib/dayjs';
import { useGetIncomes } from '@manage-easy/sdk/hooks/finances';
import { formatPrice } from '@manage-easy/utils';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

export function IncomesWidgetTotal({ projectId }: { projectId?: number }) {
	const { data: total } = useGetIncomes(
		{
			from: dayjs().utc().startOf('month').toDate(),
			to: dayjs().utc().endOf('month').toDate(),
			projectId,
		},
		{
			query: {
				select: (data) => data.total,
			},
		},
	);

	return formatPrice(total ?? 0);
}

export function IncomesWidgetChart({ projectId }: { projectId?: number }) {
	const { data } = useGetIncomes(
		{
			from: dayjs().utc().startOf('month').toDate(),
			to: dayjs().utc().endOf('month').toDate(),
			projectId,
		},
		{
			query: {
				select: (data) =>
					data.data.map((item) => ({
						x: dayjs(item.date).startOf('day').toDate(),
						y: item.value,
					})),
			},
		},
	);

	if (!data) {
		return null;
	}

	return <IncomesWidgetChartInner data={data} />;
}

function IncomesWidgetChartInner({ data }: { data: { x: Date; y: number }[] }) {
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
				colors: ['#3761e9'],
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
			series={[{ name: 'Поступления', data }]}
			type="area"
			height={94}
			width="100%"
		/>
	);
}
