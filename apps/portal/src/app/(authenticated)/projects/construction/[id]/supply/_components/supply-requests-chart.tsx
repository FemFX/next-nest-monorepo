'use client';

import { SingleWidget } from '@manage-easy/ui';

const SupplyRequestsChartInner = dynamic(() =>
	import('./supply-requests-chart-inner').then(
		(e) => e.SupplyRequestsChartInner,
	),
);

import { SupplyRequestsCollectionWrapper } from '@/app-configuration/collection-wrappers/supply-requests-collection-wrapper';
import { cn } from '@manage-easy/cn';
import { useGetSupplyRequests } from '@manage-easy/sdk/hooks/supplyRequests';
import dynamic from 'next/dynamic';

export function SupplyRequestsChart({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: supplyRequests } = useGetSupplyRequests({ projectId });

	return (
		<SingleWidget
			className={cn('size-full min-w-[220px] 2xl:min-w-[260px]', className)}
			title="Прогресс заявок"
		>
			<SupplyRequestsCollectionWrapper
				illustrationHeight={150}
				illustrationWidth={150}
				projectId={projectId}
				isEmpty={(supplyRequests?.length ?? 0) === 0}
				description="Здесь будет прогресс по заявкам"
			>
				<SupplyRequestsChartInner supplyRequests={supplyRequests ?? []} />
			</SupplyRequestsCollectionWrapper>
		</SingleWidget>
	);
}
