'use client';

import type { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { useMemo } from 'react';
import { Cell, Label, Pie, PieChart, Tooltip } from 'recharts';

import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const createWorkChartData = (
	works: ProjectWorkEntity[],
): { name: string; value: number }[] => {
	const completedCount = works.filter(
		(work) => work.status === 'Completed',
	).length;
	const totalCount = works.length;
	return [
		{ name: 'Выполнено', value: completedCount },
		{ name: 'Не выполнено', value: totalCount - completedCount },
	];
};

const COLORS = ['#0088FE', '#00C49F'];

const workChartConfig = {
	value: {
		label: 'Работы',
	},
	Completed: {
		label: 'Выполнено',
		color: 'hsl(var(--chart-4))',
	},
	NotCompleted: {
		label: 'Не выполнено',
		color: 'hsl(var(--chart-1))',
	},
};

export function WorkChartInner({ works }: { works: ProjectWorkEntity[] }) {
	const workChartData = useMemo(() => createWorkChartData(works), [works]);
	const completedWorks = works.filter((work) => work.status === 'Completed');
	const worksProgress = Math.round(
		(100 * completedWorks.length) / works.length,
	);

	return (
		<ChartContainer
			config={workChartConfig}
			className="flex aspect-square h-full max-h-[350px] justify-center rounded"
		>
			<PieChart>
				<Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie
					data={workChartData}
					dataKey="value"
					nameKey="name"
					innerRadius={60}
					outerRadius={80}
					strokeWidth={5}
				>
					{workChartData.map((entry, index) => (
						<Cell
							// biome-ignore lint: reason
							key={`cell-${index}`}
							fill={COLORS[index % COLORS.length]}
						/>
					))}
					<Label
						content={({ viewBox }) => {
							if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
								return (
									<text
										x={viewBox.cx}
										y={viewBox.cy}
										textAnchor="middle"
										dominantBaseline="middle"
									>
										<tspan
											x={viewBox.cx}
											y={viewBox.cy}
											className="fill-foreground text-3xl font-bold"
										>
											{worksProgress.toFixed(0)}%
										</tspan>
										<tspan
											x={viewBox.cx}
											y={(viewBox.cy || 0) + 24}
											className="fill-muted-foreground"
										>
											Выполнено
										</tspan>
									</text>
								);
							}
						}}
					/>
				</Pie>
			</PieChart>
		</ChartContainer>
	);
}
