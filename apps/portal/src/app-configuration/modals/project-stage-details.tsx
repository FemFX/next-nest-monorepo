import { ResourcePlannedLabel } from '@/app-configuration/data-tables/project-resource-requests';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import {
	EditableDefinitionList,
	TextAreaEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProjectStage,
	useUpdateProjectStage,
} from '@manage-easy/sdk/hooks/projectsStages';
import { ProjectStageEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useCallback } from 'react';

const ProjectStageChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-stage-checklists').then(
		(e) => e.ProjectStageChecklistModal,
	),
);

export const ProjectStageDetailsModal = NiceModal.create<{
	stageId: number;
}>(({ stageId }) => {
	return (
		<BaseDialogWrapper size="s" title="Детали этапа">
			<div className="flex flex-col gap-5">
				<Inner stageId={stageId} />
			</div>
		</BaseDialogWrapper>
	);
});

type FormState = ProjectStageEntity;

function Inner({ stageId }: { stageId: number }) {
	const { data } = useGetProjectStage(stageId);

	const { mutateAsync: updateProjectStage, isPending } =
		useUpdateProjectStage();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectStage({
				id: stageId,
				data: {
					description: values.description,
				},
			});
		},
		[stageId, updateProjectStage],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			nameMaxWidth={200}
			className="pb-[24px]"
			items={[
				{
					name: 'Название',
					content: data.title,
				},
				{
					name: 'Плановый?',
					content: <ResourcePlannedLabel value={!data.isOverhead} />,
				},
				{
					name: 'Период (план)',
					content: `${data.startedAt ? formatDateDefault(data.startedAt) : '-'} - ${data.completedAt ? formatDateDefault(data.completedAt) : '-'}`,
				},
				{
					name: 'Период (факт)',
					content: `${data.factStartedAt ? formatDateDefault(data.factStartedAt) : '-'} - ${data.factCompletedAt ? formatDateDefault(data.factCompletedAt) : '-'}`,
				},
				{
					name: 'Комментарий',
					content: data.description,
					form: (
						<TextAreaEditableField<FormState>
							path="description"
							name="description"
						/>
					),
					paths: ['description'],
				},
				{
					name: 'Контрольный список',
					content: (
						<Button
							size="m"
							view="outlined-action"
							onClick={() =>
								NiceModal.show(ProjectStageChecklistModal, {
									checklistItems: data.checklistItems ?? [],
									stageId,
									projectId: data.projectId,
								})
							}
						>
							Открыть чек-лист
						</Button>
					),
				},
			]}
		/>
	);
}
