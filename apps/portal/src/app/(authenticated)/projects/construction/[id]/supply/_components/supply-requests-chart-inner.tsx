'use client';

import {
	type SupplyRequestEntity,
	SupplyRequestStatus,
} from '@manage-easy/sdk/types';
import { useMemo } from 'react';
import { Cell, Label, Pie, PieChart, Tooltip } from 'recharts';

import { supplyRequestStatusMapper } from '@/app-configuration/mappers/supply-request-status';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const createSupplyRequestsChartData = (
	supplyRequests: SupplyRequestEntity[],
): { name: string; value: number }[] => {
	return Object.values(SupplyRequestStatus).map((status) => ({
		name: supplyRequestStatusMapper[status],
		value: supplyRequests.filter((sr) => sr.status === status).length,
	}));
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const supplyRequestChartConfig = {
	value: {
		label: 'Работы',
	},
	New: {
		label: 'Новая заявка',
		color: '#0088FE',
	},
	Accepted: {
		label: 'Принята в работу',
		color: '#00C49F',
	},
	Duplicate: {
		label: 'Дубликат',
		color: '#FFBB28',
	},
	Done: {
		label: 'Выполнена',
		color: '#FF8042',
	},
};
export function SupplyRequestsChartInner({
	supplyRequests,
}: { supplyRequests: SupplyRequestEntity[] }) {
	const supplyRequestChartData = useMemo(
		() => createSupplyRequestsChartData(supplyRequests),
		[supplyRequests],
	);
	const completedSupplyRequests = supplyRequests.filter(
		(supplyRequest) => supplyRequest.status === SupplyRequestStatus.Done,
	);
	const supplyRequestsProgress = Math.round(
		(100 * completedSupplyRequests.length) / supplyRequests.length,
	);

	return (
		<ChartContainer
			config={supplyRequestChartConfig}
			className="flex aspect-square h-full max-h-[350px] justify-center rounded"
		>
			<PieChart>
				<Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie
					data={supplyRequestChartData}
					dataKey="value"
					nameKey="name"
					innerRadius={60}
					outerRadius={80}
					strokeWidth={5}
				>
					{supplyRequestChartData.map((entry, index) => (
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
											{supplyRequestsProgress.toFixed(0)}%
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
