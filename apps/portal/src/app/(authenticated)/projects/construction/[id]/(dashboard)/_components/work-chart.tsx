'use client';

import { SingleWidget } from '@manage-easy/ui';

const WorkChartInner = dynamic(() =>
	import('./work-chart-inner').then((e) => e.WorkChartInner),
);

import { WorksCollectionWrapper } from '@/app-configuration/collection-wrappers/works-collection-wrapper';
import { cn } from '@manage-easy/cn';
import { useGetProjectStages } from '@manage-easy/sdk/hooks/projectsStages';
import dynamic from 'next/dynamic';

export function WorkChart({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: works } = useGetProjectStages(projectId, {
		query: {
			select: (stages) => stages.flatMap((stage) => stage.works),
		},
	});

	return (
		<SingleWidget
			className={cn('size-full min-w-[220px] 2xl:min-w-[260px]', className)}
			title="Прогресс работ"
		>
			<WorksCollectionWrapper
				illustrationHeight={150}
				illustrationWidth={150}
				projectId={projectId}
				isEmpty={(works?.length ?? 0) === 0}
				description="Здесь будет прогресс по работам"
			>
				<WorkChartInner works={works ?? []} />
			</WorksCollectionWrapper>
		</SingleWidget>
	);
}
