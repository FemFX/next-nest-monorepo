'use client';

import { useMemo } from 'react';

import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { TaskEntity } from '@manage-easy/sdk/types';
import { Cell, Label, Pie, PieChart, Tooltip } from 'recharts';

type Task = NonNullable<TaskEntity[]>[number];

const createChartData = (tasks: Task[]): { name: string; value: number }[] => {
	const statusCounts = tasks.reduce((acc: Record<string, number>, task) => {
		acc[task.status] = (acc[task.status] || 0) + 1;
		return acc;
	}, {});

	return Object.keys(statusCounts).map((status) => ({
		name: status,
		value: statusCounts[status],
	}));
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const chartConfig = {
	value: {
		label: 'Задачи',
	},
	Open: {
		label: 'Открыта',
		color: 'hsl(var(--chart-1))',
	},
	InProgress: {
		label: 'В прогрессе',
		color: 'hsl(var(--chart-2))',
	},
	Done: {
		label: 'Ожидает проверки',
		color: 'hsl(var(--chart-3))',
	},
	Completed: {
		label: 'Выполнено',
		color: 'hsl(var(--chart-4))',
	},
};

export function TaskChartInner({
	tasks,
}: {
	tasks: TaskEntity[];
}) {
	const chartData = useMemo(() => createChartData(tasks), [tasks]);
	const completedTasks = tasks.filter((t) => t.status === 'Completed');
	const tasksProgress =
		tasks.length === 0
			? 0
			: Math.round((100 * completedTasks.length) / tasks.length);

	return (
		<ChartContainer
			config={chartConfig}
			className="aspect-square h-full max-h-[350px]"
		>
			<PieChart>
				<Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie
					data={chartData}
					dataKey="value"
					nameKey="name"
					innerRadius={60}
					outerRadius={80}
					strokeWidth={5}
				>
					{chartData.map((entry, index) => (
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
											{tasksProgress.toFixed(0)}%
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
