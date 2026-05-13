'use client';

import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { formatPrice } from '@manage-easy/utils';
import { Cell, Label, Legend, Pie, PieChart, Tooltip } from 'recharts';

const materialsChartConfig = {
	People: {
		label: 'Люди',
		color: 'hsl(var(--chart-3))',
	},
	Materials: {
		label: 'Материалы',
		color: 'hsl(var(--chart-4))',
	},
	Mechanisms: {
		label: 'Механизмы',
		color: 'hsl(var(--chart-1))',
	},
	Overhead: {
		label: 'Косвенные',
		color: 'hsl(var(--chart-2))',
	},
};

export function ResourceChartInner({
	totalAmount,
	peopleAmount,
	overheadAmount,
	materialsAmount,
	mechanismsAmount,
}: {
	totalAmount: number;
	peopleAmount: number;
	materialsAmount: number;
	mechanismsAmount: number;
	overheadAmount: number;
}) {
	return (
		<ChartContainer
			config={materialsChartConfig}
			className="flex aspect-square h-full max-h-[350px] justify-center rounded"
		>
			<PieChart>
				<Tooltip
					cursor={false}
					content={
						<ChartTooltipContent
							hideLabel
							valueFormatter={(value) => formatPrice(Number(value))}
						/>
					}
				/>
				<Pie
					data={[
						{ name: 'Люди', value: peopleAmount },
						{ name: 'Материалы', value: materialsAmount },
						{ name: 'Механизмы', value: mechanismsAmount },
						{ name: 'Косвенные', value: overheadAmount },
					]}
					dataKey="value"
					nameKey="name"
					innerRadius={70}
					outerRadius={100}
					strokeWidth={5}
				>
					<Cell fill="#F4A261" />
					<Cell fill="#FF6F61" />
					<Cell fill="#6A5ACD" />
					<Cell fill="#5D737E" />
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
											className="fill-foreground text-xl font-bold"
										>
											{formatPrice(totalAmount)}
										</tspan>
										<tspan
											x={viewBox.cx}
											y={(viewBox.cy || 0) + 24}
											className="fill-muted-foreground"
										>
											Итого
										</tspan>
									</text>
								);
							}
						}}
					/>
				</Pie>
				<Tooltip />
				<Legend verticalAlign="bottom" align="center" />
			</PieChart>
		</ChartContainer>
	);
}
