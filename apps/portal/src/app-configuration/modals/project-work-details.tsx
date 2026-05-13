import { ResourcePlannedLabel } from '@/app-configuration/data-tables/project-resource-requests';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button, Label } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	SelectEditableField,
	TextAreaEditableField,
} from '@manage-easy/editable-fields';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	useGetProjectWork,
	useUpdateProjectWork,
} from '@manage-easy/sdk/hooks/projectsWorks';
import { ProjectStatus, ProjectWorkEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useCallback } from 'react';
import {
	projectWorkStatusIconMapper,
	projectWorkStatusMapper,
	projectWorkStatusOptions,
	projectWorkStatusThemeMapper,
} from '../mappers/project-work-status';

const ProjectWorkChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-checklists').then(
		(e) => e.ProjectWorkChecklistModal,
	),
);

export const ProjectWorkDetailsModal = NiceModal.create<{
	workId: number;
	projectId: number;
}>(({ workId, projectId }) => {
	return (
		<BaseDialogWrapper size="m" title="Детали работы">
			<div className="flex flex-col gap-5">
				<Inner workId={workId} projectId={projectId} />
			</div>
		</BaseDialogWrapper>
	);
});

type FormState = ProjectWorkEntity;

function Inner({ workId, projectId }: { workId: number; projectId: number }) {
	const { data: project } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				status: data.status,
			}),
		},
	});
	const { data } = useGetProjectWork(workId);

	const { mutateAsync: updateProjectWork, isPending } = useUpdateProjectWork();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectWork({
				id: workId,
				data: {
					status: values.status,
					comment: values.comment,
					startedAt: values.startedAt,
					completedAt: values.completedAt,
					factStartedAt: values.factStartedAt,
					factCompletedAt: values.factCompletedAt,
				},
			});
		},
		[workId, updateProjectWork],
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
					name: 'Плановая?',
					content: <ResourcePlannedLabel value={!data.isOverhead} />,
				},
				{
					name: 'Статус',
					content: (
						<Label
							icon={projectWorkStatusIconMapper[data.status]}
							size="s"
							theme={projectWorkStatusThemeMapper[data.status]}
							title={data.title}
							className={cn('rounded-[16px]!', {
								'line-through!': data.isCanceled,
							})}
						>
							{projectWorkStatusMapper[data.status]}
						</Label>
					),
					form: (
						<SelectEditableField<FormState>
							options={projectWorkStatusOptions}
							path="status"
							name="status"
						/>
					),
					paths: ['status'],
				},
				{
					name: 'Период (план)',
					content: `${data.startedAt ? formatDateDefault(data.startedAt) : '-'} - ${data.completedAt ? formatDateDefault(data.completedAt) : '-'}`,
					form:
						project?.status === ProjectStatus.Draft || data.isOverhead ? (
							<div className="flex items-center gap-2">
								<DatePickerEditableField<FormState>
									path="startedAt"
									name="startedAt"
								/>
								-
								<DatePickerEditableField<FormState>
									path="completedAt"
									name="completedAt"
								/>
							</div>
						) : undefined,
					paths: ['startedAt', 'completedAt'],
				},
				{
					name: 'Период (факт)',
					content: `${data.factStartedAt ? formatDateDefault(data.factStartedAt) : '-'} - ${data.factCompletedAt ? formatDateDefault(data.factCompletedAt) : '-'}`,
					form: (
						<div className="flex items-center gap-2">
							<DatePickerEditableField<FormState>
								path="factStartedAt"
								name="factStartedAt"
							/>
							-
							<DatePickerEditableField<FormState>
								path="factCompletedAt"
								name="factCompletedAt"
							/>
						</div>
					),
					paths: ['factStartedAt', 'factCompletedAt'],
					hidden: project?.status === ProjectStatus.Draft,
				},
				{
					name: 'Комментарий',
					content: data.comment,
					form: (
						<TextAreaEditableField<FormState> path="comment" name="comment" />
					),
					paths: ['comment'],
				},
				{
					name: 'Контрольный список',
					content: (
						<Button
							size="m"
							view="outlined-action"
							onClick={() =>
								NiceModal.show(ProjectWorkChecklistModal, {
									checklistItems: data.checklistItems ?? [],
									workId,
									projectId,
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
