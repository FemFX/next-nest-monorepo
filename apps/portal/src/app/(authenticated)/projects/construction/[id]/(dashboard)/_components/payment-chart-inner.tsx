'use client';

import { Pie, PieChart, Tooltip } from 'recharts';

import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function PaymentChartInner() {
	return (
		<ChartContainer
			config={{}}
			className="flex aspect-square h-full max-h-[350px] justify-center rounded [&_.recharts-pie-label-text]:fill-foreground"
		>
			<PieChart>
				<Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie data={[]} dataKey="value" label nameKey="name">
					{/*{[].map((entry, index) => (*/}
					{/*	<Cell*/}
					{/*		key={`cell-${index}`}*/}
					{/*		fill={COLORS[index % COLORS.length]}*/}
					{/*	/>*/}
					{/*))}*/}
				</Pie>
			</PieChart>
		</ChartContainer>
	);
}
