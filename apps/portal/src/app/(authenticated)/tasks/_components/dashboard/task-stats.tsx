'use client';

import { CartesianGrid, Line, LineChart, XAxis } from 'recharts';

import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';

import { ChartCollectionWrapper } from '@/app-configuration/collection-wrappers/chart-collection-wrapper';
import { useGetTasksStats } from '@manage-easy/sdk/hooks/tasks';
import { ScrollArea } from '@manage-easy/ui';
import { TopAssignee } from './top-assignee';

const chartConfig = {
	created_tasks: {
		label: 'Создано задач',
		color: 'hsl(var(--chart-1))',
	},
	completed_tasks: {
		label: 'Выполнено задач',
		color: 'hsl(var(--chart-2))',
	},
} satisfies ChartConfig;

export type ClientTaskStats = {
	month: string;
	created_tasks: number;
	completed_tasks: number;
};

export type ClientTopAssignee = {
	user_id: number;
	name: string;
	task_count: number;
};

export type GetStatsResponse = {
	stats: ClientTaskStats[];
	topAssignee: ClientTopAssignee[];
};

export function TaskStats() {
	const { data } = useGetTasksStats();
	const taskStats = data as GetStatsResponse;

	return (
		<ChartCollectionWrapper
			isEmpty={
				(taskStats?.stats ?? []).reduce(
					(acc, cur) => acc + cur.created_tasks,
					0,
				) === 0
			}
		>
			<ScrollArea>
				<ChartContainer className="max-h-[500px]" config={chartConfig}>
					<LineChart
						accessibilityLayer
						data={taskStats?.stats ?? []}
						margin={{
							left: 24,
							right: 24,
							bottom: 12,
						}}
					>
						<CartesianGrid vertical={false} />
						<XAxis
							dataKey="month"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							tickFormatter={(value) => value.slice(0, 3)}
						/>
						<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
						<Line
							dataKey="created_tasks"
							type="monotone"
							stroke="var(--color-created_tasks)"
							strokeWidth={2}
							dot={false}
						/>
						<Line
							dataKey="completed_tasks"
							type="monotone"
							stroke="var(--color-completed_tasks)"
							strokeWidth={2}
							dot={false}
						/>
					</LineChart>
				</ChartContainer>
				<div className="mx-auto flex w-full justify-between px-8">
					{taskStats?.topAssignee?.[0] && (
						<TopAssignee
							id={taskStats.topAssignee[0].user_id}
							count={taskStats.topAssignee[0].task_count}
						/>
					)}
				</div>
			</ScrollArea>
		</ChartCollectionWrapper>
	);
}
