'use client';

import { useMemo } from 'react';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { useGetProjects } from '@manage-easy/sdk/hooks/projects';
import { ProjectEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';

export function ProjectStatusWidget() {
	const { data: projects } = useGetProjects();

	return (
		<SingleWidget
			className="size-full min-w-[220px] 2xl:min-w-[260px]"
			title="Прогресс строительных проектов"
		>
			<ProjectsCollectionWrapper
				illustrationHeight={100}
				illustrationWidth={125}
				isEmpty={(projects?.length ?? 0) === 0}
				description="Здесь будет прогресс по задачам"
			>
				<ProjectChartInner projects={projects ?? []} />
			</ProjectsCollectionWrapper>
		</SingleWidget>
	);
}

const createChartData = (
	tasks: ProjectEntity[],
): { name: string; value: number }[] => {
	const statusCounts = tasks.reduce((acc: Record<string, number>, task) => {
		acc[task.status] = (acc[task.status] || 0) + 1;
		return acc;
	}, {});

	return Object.keys(statusCounts).map((status) => ({
		name: status,
		value: statusCounts[status],
	}));
};

const COLORS = [
	'#0088FE',
	'#00C49F',
	'#FFBB28',
	'#FF8042',
	'#A28DFF',
	'#FF6384',
];

const chartConfig = {
	value: {
		label: 'Строительные проекты',
	},
	Draft: {
		label: 'Подготовка',
		color: '#0088FE',
	},
	Cancelled: {
		label: 'Отменен',
		color: '#00C49F',
	},
	Done: {
		label: 'Завершен',
		color: '#FFBB28',
	},
	Completed: {
		label: 'Сдан',
		color: '#FF8042',
	},
	InProgress: {
		label: 'В процессе',
		color: '#A28DFF',
	},
	OnHold: {
		label: 'На паузе',
		color: '#FF6384',
	},
};

export function ProjectChartInner({
	projects,
}: {
	projects: ProjectEntity[];
}) {
	const chartData = useMemo(() => createChartData(projects), [projects]);
	return (
		<ChartContainer
			config={chartConfig}
			className="aspect-square h-full max-h-[350px]"
		>
			<PieChart>
				<Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie data={chartData} dataKey="value" nameKey="name" strokeWidth={5}>
					{chartData.map((entry, index) => (
						<Cell
							// biome-ignore lint: reason
							key={`cell-${index}`}
							fill={COLORS[index % COLORS.length]}
						/>
					))}
				</Pie>
			</PieChart>
		</ChartContainer>
	);
}
