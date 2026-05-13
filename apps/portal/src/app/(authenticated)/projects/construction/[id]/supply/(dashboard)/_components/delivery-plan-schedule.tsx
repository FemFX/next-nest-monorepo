'use client';
import { ChartCollectionWrapper } from '@/app-configuration/collection-wrappers/chart-collection-wrapper';
import { cn } from '@manage-easy/cn';
import { useGetSupplyOrderDeliveriesCount } from '@manage-easy/sdk/hooks/supplyOrders';

import {
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';

export const DeliveryPlanSchedule = ({ projectId }: { projectId?: number }) => {
	const { data } = useGetSupplyOrderDeliveriesCount({ projectId });
	const isEmpty = false;

	return (
		<ChartCollectionWrapper
			className={cn({ 'max-h-[300px]': isEmpty })}
			isEmpty={isEmpty}
		>
			<ResponsiveContainer width="100%" height={280}>
				<LineChart data={data ?? []}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis
						dataKey="month"
						label={{ value: 'Дата', position: 'insideBottomRight', offset: -3 }}
					/>
					<YAxis
						label={{ value: 'Количество', angle: -90, position: 'insideLeft' }}
					/>
					<Tooltip
						formatter={(value: number) => [`Количество: ${value}`, '']}
					/>
					<Line
						type="monotone"
						dataKey="count"
						stroke="#82ca9d"
						activeDot={{ r: 8 }}
					/>
				</LineChart>
			</ResponsiveContainer>
		</ChartCollectionWrapper>
	);
};
