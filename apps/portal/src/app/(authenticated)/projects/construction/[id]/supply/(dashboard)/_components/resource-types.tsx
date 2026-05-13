'use client';

import { ChartCollectionWrapper } from '@/app-configuration/collection-wrappers/chart-collection-wrapper';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';
import {
	ProjectResourceEntity,
	ProjectStatus,
	ResourceType,
} from '@manage-easy/sdk/types';
import {
	Bar,
	BarChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

export const ResourceTypes = ({ projectId }: { projectId?: number }) => {
	const { data, isLoading } = useGetProjectResources(
		{
			projectId,
			projectStatus: ProjectStatus.InProgress,
		},
		{ query: { refetchOnMount: true } },
	);
	if (isLoading) return <p>Загрузка...</p>;

	const aggregatedData = data?.reduce(
		(acc, curr: ProjectResourceEntity) => {
			const { type } = curr;
			if (!acc[type]) {
				acc[type] = {
					type,
					ordered: 0,
					fact: 0,
					delivered: 0,
				};
			}

			acc[type].fact += curr.actualVolume;
			acc[type].ordered += curr.orderedVolume;
			acc[type].delivered += curr.deliveredVolume;
			return acc;
		},
		{} as Record<
			string,
			{ type: string; ordered: number; fact: number; delivered: number }
		>,
	);

	const chartData = [
		{
			name: 'Материалы',
			ordered: aggregatedData?.[ResourceType.Material]?.ordered || 0,
			fact: aggregatedData?.[ResourceType.Material]?.fact || 0,
			delivered: aggregatedData?.[ResourceType.Material]?.delivered || 0,
		},
		{
			name: 'Косвенные',
			ordered: aggregatedData?.[ResourceType.Overhead]?.ordered || 0,
			fact: aggregatedData?.[ResourceType.Overhead]?.fact || 0,
			delivered: aggregatedData?.[ResourceType.Overhead]?.delivered || 0,
		},
		{
			name: 'Механизмы',
			ordered: aggregatedData?.[ResourceType.Mechanisms]?.ordered || 0,
			fact: aggregatedData?.[ResourceType.Mechanisms]?.fact || 0,
			delivered: aggregatedData?.[ResourceType.Mechanisms]?.delivered || 0,
		},
	];

	return (
		<ChartCollectionWrapper isEmpty={data?.length === 0}>
			<ResponsiveContainer width="100%" height={280}>
				<BarChart data={chartData}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey="name" />
					<YAxis />
					<Tooltip
						formatter={(value, name) => value}
						// formatter={(value, name) =>
						// 	name === 'В' ? `Всего: ${value}` :	name === 'З'?` В доставке: ${value}`: `Доставлено: ${value}`
						// }
					/>
					<Bar dataKey="ordered" fill="#8884d8" name="В доставке" />
					<Bar dataKey="delivered" fill="#82ca9d" name="Доставлено" />
					<Bar dataKey="fact" fill="#82ca9d" name="Всего" />
				</BarChart>
			</ResponsiveContainer>
		</ChartCollectionWrapper>
	);
};
