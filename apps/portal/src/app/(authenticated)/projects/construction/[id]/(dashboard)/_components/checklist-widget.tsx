'use client';

import { OnboardingMenu } from '@gravity-ui/components';
import {
	useGetProject,
	useGetProjectInProgressCriteria,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import {
	type ProjectInProgressCriteriaEntity,
	ProjectStatus,
} from '@manage-easy/sdk/types';
import { useState } from 'react';

export function ChecklistWidget({ projectId }: { projectId: number }) {
	const { data: projectStatus } = useGetProject(projectId, {
		query: {
			select: (e) => e.status,
		},
	});

	if (projectStatus !== ProjectStatus.Draft) {
		return null;
	}
	return <ChecklistWidgetLayer1 projectId={projectId} />;
}

function ChecklistWidgetLayer1({ projectId }: { projectId: number }) {
	const { data } = useGetProjectInProgressCriteria(projectId, {
		query: {
			select: (data) => {
				const conditions = [
					data.hasMembers,
					data.hasStages,
					data.hasWorks,
					data.hasClient,
					data.hasProjectDocumentation,
					data.hasPositiveContractAmount,
					data.hasContractSignedDate,
					data.hasContractNumber,
					data.hasContractDuration,
				];
				const completedConditions = conditions.filter(Boolean).length;
				const progress = Math.round(
					(completedConditions / conditions.length) * 100,
				);

				return {
					data,
					progress,
				};
			},
		},
	});

	if (!data) return null;
	return (
		<ChecklistWidgetLayer2
			data={data.data}
			progress={data.progress}
			projectId={projectId}
		/>
	);
}

function ChecklistWidgetLayer2({
	projectId,
	data,
	progress,
}: {
	projectId: number;
	data: ProjectInProgressCriteriaEntity;
	progress: number;
}) {
	const [expanded, setExpanded] = useState(false);
	const { mutateAsync: updateStatus } = useUpdateProject();

	return (
		<OnboardingMenu
			className="fixed! bottom-5 right-10"
			expanded={expanded}
			title="Процесс подготовки"
			progress={progress}
			onExpand={setExpanded}
			completeButtonText="Начать"
			onCompleteClick={async () => {
				if (progress === 100) {
					await updateStatus({
						id: projectId,
						data: { status: ProjectStatus.InProgress },
					});
					window.location.reload();
				}
			}}
		>
			<OnboardingMenu.Item
				title="Добавьте участников проекта"
				status={data.hasMembers ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Добавьте ТЗ"
				status={data.hasSpecification ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните этапы проекта"
				status={data.hasStages ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните работы проекта"
				status={data.hasWorks ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Выберите клиента"
				status={data.hasClient ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Загрузите проектную документацию"
				status={data.hasProjectDocumentation ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните сумму договора"
				status={data.hasPositiveContractAmount ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните дату подписания договора"
				status={data.hasContractSignedDate ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните номер договора"
				status={data.hasContractNumber ? 'completed' : 'pending'}
			/>
			<OnboardingMenu.Item
				title="Заполните срок строительства в договоре"
				status={data.hasContractDuration ? 'completed' : 'pending'}
			/>
		</OnboardingMenu>
	);
}
