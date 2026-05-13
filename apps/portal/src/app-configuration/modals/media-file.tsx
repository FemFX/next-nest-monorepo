import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	getProjectMediaFileQueryKey,
	useGetProjectMediaFile,
	useUpdateProjectMedia,
} from '@manage-easy/sdk/hooks/projectMedia';
import { PathMediableEntity, ProjectMediaEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { ProjectReportEditableField } from '../editable-fields/project-report';
import { ProjectStageEditableField } from '../editable-fields/project-stage';
import { ProjectWorkEditableField } from '../editable-fields/project-work';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

type FormState = ProjectMediaEntity;

export const MediaFileModal = NiceModal.create<{
	fileId: number;
	entityType: PathMediableEntity;
	entityId: number;
	projectId: number;
}>(({ fileId, entityType, entityId, projectId }) => {
	const queryClient = useQueryClient();
	const { data } = useGetProjectMediaFile(fileId, entityId, entityType);

	const { mutateAsync: updateProjectMedia, isPending } = useUpdateProjectMedia({
		mutation: {
			onSuccess: async (data) => {
				await queryClient.invalidateQueries({
					queryKey: getProjectMediaFileQueryKey(fileId, entityId, entityType),
				});
			},
		},
	});

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			if (data?.id) {
				await updateProjectMedia({
					id: data.id,
					data: {
						reportId: values.reportId ?? undefined,
						workId: values.workId ?? undefined,
						stageId: values.stageId ?? undefined,
					},
				});
			}
		},
		[data?.id, updateProjectMedia],
	);

	const modal = useModal();

	if (!data) {
		return null;
	}

	return (
		<BaseDialogWrapper size="m" title="Связь">
			<EditableDefinitionList
				entity={data}
				onSave={onSave}
				isLoading={isPending}
				items={[
					{
						name: 'Работа',
						content: data.workTitle,
						form: (
							<ProjectWorkEditableField<FormState>
								// hasClear
								projectId={projectId}
								path="workId"
							/>
						),
						paths: ['workId'],
					},
					{
						name: 'Этап',
						content: data.stageTitle,
						form: (
							<ProjectStageEditableField<FormState>
								// hasClear
								projectId={projectId}
								path="stageId"
							/>
						),
						paths: ['stageId'],
					},
					{
						name: 'Отчет',
						content: data.reportTitle,
						form: (
							<ProjectReportEditableField<FormState>
								// hasClear
								projectId={projectId}
								path="reportId"
							/>
						),
						paths: ['reportId'],
					},
					{
						name: 'Дата создания',
						content: formatDateDefault(data.createdAt),
					},
					{
						name: 'Дата обновления',
						content: formatDateDefault(data.updatedAt),
					},
				]}
			/>
			{/* {data && (
				<DefinitionList>
					<DefinitionList.Item name="Работа">
						{data.workTitle || EmptyColumnSymbol}
					</DefinitionList.Item>
					<DefinitionList.Item name="Этап">
						{data.stageTitle || EmptyColumnSymbol}
					</DefinitionList.Item>
					<DefinitionList.Item name="Отчет">
						{data.reportTitle || EmptyColumnSymbol}
					</DefinitionList.Item>

					<DefinitionList.Item name="Дата создания">
						{formatDateDefault(data.createdAt)}
					</DefinitionList.Item>
					<DefinitionList.Item name="Дата обновления">
						{formatDateDefault(data.updatedAt)}
					</DefinitionList.Item>
				</DefinitionList>
			)} */}
		</BaseDialogWrapper>
	);
});
