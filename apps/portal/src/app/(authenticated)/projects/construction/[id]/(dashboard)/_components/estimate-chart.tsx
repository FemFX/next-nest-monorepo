'use client';

import { SingleWidget } from '@manage-easy/ui';

import { ResourceCollectionWrapper } from '@/app-configuration/collection-wrappers/resource-collection-wrapper';
import { useGetProjectStages } from '@manage-easy/sdk/hooks/projectsStages';
import { ResourceType } from '@manage-easy/sdk/types';
import dynamic from 'next/dynamic';

const ResourceChartInner = dynamic(
	() => import('./resource-chart-inner').then((e) => e.ResourceChartInner),
	{ ssr: false },
);

export function EstimateChart({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data } = useGetProjectStages(projectId, {
		query: {
			select: (stages) => {
				let peopleAmount = 0;
				let materialsAmount = 0;
				let mechanismsAmount = 0;
				let overheadAmount = 0;
				let totalAmount = 0;

				for (const stage of stages) {
					for (const work of stage.works) {
						const workAmount = work.actualUnitPrice * work.actualVolume;
						totalAmount += workAmount;
						peopleAmount += workAmount;
						for (const resource of work.resources) {
							totalAmount += resource.actualAmount;
							if (resource.type === ResourceType.Overhead) {
								overheadAmount += resource.actualAmount;
							}
							if (resource.type === ResourceType.Mechanisms) {
								mechanismsAmount += resource.actualAmount;
							}
							if (resource.type === ResourceType.Material) {
								materialsAmount += resource.actualAmount;
							}
						}
					}
				}

				return {
					totalAmount:
						peopleAmount + materialsAmount + mechanismsAmount + overheadAmount,
					peopleAmount: peopleAmount,
					materialsAmount: materialsAmount,
					mechanismsAmount: mechanismsAmount,
					overheadAmount: overheadAmount,
				};
			},
		},
	});

	return (
		<SingleWidget className={className} title="Смета">
			<ResourceCollectionWrapper
				illustrationHeight={150}
				illustrationWidth={150}
				projectId={projectId}
				isEmpty={data?.totalAmount === 0}
				description="Здесь будет информация по ресурсам"
			>
				<ResourceChartInner
					peopleAmount={data?.peopleAmount ?? 0}
					materialsAmount={data?.materialsAmount ?? 0}
					totalAmount={data?.totalAmount ?? 0}
					mechanismsAmount={data?.mechanismsAmount ?? 0}
					overheadAmount={data?.overheadAmount ?? 0}
				/>
			</ResourceCollectionWrapper>
		</SingleWidget>
	);
}
