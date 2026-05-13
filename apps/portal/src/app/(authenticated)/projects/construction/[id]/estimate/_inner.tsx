'use client';

import { useMemo } from 'react';

import { useGetProjectStages } from '@manage-easy/sdk/hooks/projectsStages';

import { StepperWrapper } from './_stepper-wrapper';

export function ProjectEstimateInnerPage({
	projectId,
}: {
	projectId: number;
}) {
	const { data: stages } = useGetProjectStages(projectId);
	const paidEstimatePrice = useMemo(
		() => stages?.reduce((acc, item) => acc + item.actualAmount, 0) ?? 0,
		[stages],
	);
	const planEstimatePrice = useMemo(
		() =>
			stages?.reduce((totalSum, stage) => {
				const stageTotal = stage.works.reduce(
					(acc, work) =>
						acc +
						(work.planMaterialPrice || 0) +
						(work.planWorkPrice || 0) +
						(work.planOtherExpenses || 0),
					0,
				);
				return totalSum + stageTotal;
			}, 0) ?? 0,
		[stages],
	);
	const estimatePrice = useMemo(
		() =>
			stages?.reduce((totalSum, stage) => {
				const stageTotal = stage.works.reduce(
					(acc, work) =>
						acc +
						(work.actualMaterialPrice || 0) +
						(work.actualWorkPrice || 0) +
						(work.actualOtherExpenses || 0),
					0,
				);
				return totalSum + stageTotal;
			}, 0) ?? 0,
		[stages],
	);

	return (
		<StepperWrapper
			projectId={projectId}
			paidEstimatePrice={paidEstimatePrice}
			planEstimatePrice={planEstimatePrice}
			estimatePrice={estimatePrice}
			stages={stages ?? []}
		/>
	);
}
