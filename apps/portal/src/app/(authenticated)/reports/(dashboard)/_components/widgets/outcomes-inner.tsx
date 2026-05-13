'use client';
import dayjs from '@/lib/dayjs';
import { useGetOutcomes } from '@manage-easy/sdk/hooks/finances';
import { formatPrice } from '@manage-easy/utils';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

export function OutcomesWidgetTotal({ projectId }: { projectId?: number }) {
	const { data } = useGetOutcomes(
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

	return formatPrice(data ?? 0);
}

export function OutcomesWidgetChart({ projectId }: { projectId?: number }) {
	const { data } = useGetOutcomes(
		{
			from: dayjs().utc().startOf('month').toDate(),
			to: dayjs().utc().endOf('month').toDate(),
			projectId,
		},
		{
			query: {
				select: (data) =>
					data.data.map((item) => ({
						x: new Date(item.date),
						y: item.value,
					})),
			},
		},
	);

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
				colors: ['#ff7188'],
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
			series={[{ name: 'Расход', data }]}
			type="area"
			height={94}
			width="100%"
		/>
	);
}
