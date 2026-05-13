'use client';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import dynamic from 'next/dynamic';
const Chart = dynamic(() => import('react-apexcharts'), {
	ssr: false,
});

export function ProjectStatusesWidgetChart() {
	const { data } = useGetProjects(
		{},
		{
			query: {
				select: (data) =>
					data
						.filter((e) => e.status !== 'Completed')
						.map((e) => ({
							name: e.title,
							status: e.status,
							totalTasks: e.totalWorksCount,
							completedTasks: e.completedWorksCount,
						})),
			},
		},
	);
	if (!data) return null;

	return (
		<Chart
			series={[
				{
					name: 'Подготовка',
					data: data
						.filter((project) => project.status === 'Draft')
						.map((project) => ({
							x: project.name,
							y: project.completedTasks,
						})),
					color: '#FFB74D',
				},
				{
					name: 'В работе',
					data: data
						.filter((project) => project.status === 'InProgress')
						.map((project) => ({
							x: project.name,
							y: project.completedTasks,
						})),
					color: '#42A5F5',
				},
				{
					name: 'Завершен',
					data: data
						.filter((project) => project.status === 'Done')
						.map((project) => ({
							x: project.name,
							y: project.completedTasks,
						})),
					color: '#66BB6A',
				},
			]}
			height={400}
			type="bar"
			options={{
				chart: {
					type: 'bar',
					stacked: true,
					toolbar: { show: false },
				},
				xaxis: {
					categories: data.map((project) => project.name),
				},
				yaxis: {
					labels: {
						formatter: (value) => `${value}`,
					},
				},
				plotOptions: {
					bar: {
						horizontal: true,
						barHeight: '50%',
					},
				},
				legend: {
					position: 'bottom',
				},
				tooltip: {
					shared: true,
					intersect: false,
					y: {
						formatter: (value) => `${value || 0} работ`,
					},
				},
				dataLabels: {
					enabled: false,
				},
			}}
		/>
	);
}
