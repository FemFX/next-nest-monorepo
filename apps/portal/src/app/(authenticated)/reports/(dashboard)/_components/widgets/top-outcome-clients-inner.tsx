'use client';
import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/ui/chart';
import { useGetTopProjectByOutcome } from '@manage-easy/sdk/hooks/projects';
import { Cell, LabelList, Pie, PieChart } from 'recharts';

const COLORS = [
	'#0088FE',
	'#00C49F',
	'#FFBB28',
	'#FF8042',
	'#006BB3',
	'#00A57D',
	'#FF9F30',
	'#FF6A13',
	'#0099E6',
	'#33CC99',
];

export function TopOutcomeClientsWidgetChart({
	className,
}: { className?: string }) {
	const { data } = useGetTopProjectByOutcome();
	if (!data) return null;

	const chartConfig = data.reduce<ChartConfig>(
		(acc, item, index) => ({
			// biome-ignore lint/performance/noAccumulatingSpread: <explanation>
			...acc,
			[item.project]: {
				label: item.project,
				color: COLORS[index],
			},
		}),
		{},
	);

	return (
		<ChartContainer
			config={chartConfig}
			className="mx-auto aspect-square size-full h-[94px] bg-white [&_.recharts-text]:fill-background"
		>
			<PieChart>
				<ChartTooltip
					content={<ChartTooltipContent nameKey="project" hideLabel />}
				/>
				<Pie
					data={data}
					dataKey="amount"
					nameKey="project"
					cx="50%"
					cy="50%"
					outerRadius="80%"
					fill="#8884d8"
					label={({ name }) => chartConfig[name]?.label || name}
				>
					{data.map((entry, index) => (
						<Cell
							key={`cell-${entry.project}`}
							fill={chartConfig[entry.project].color}
						/>
					))}
					<LabelList
						dataKey="project"
						className="fill-background"
						stroke="none"
						fontSize={12}
					/>
				</Pie>
			</PieChart>
		</ChartContainer>
	);
}
