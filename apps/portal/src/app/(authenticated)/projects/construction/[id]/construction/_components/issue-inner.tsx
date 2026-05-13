'use client';

import { ProjectWorkDetailsModal } from '@/app-configuration/modals/project-work-details';
import { LinkButton } from '@/components/ui/link-button';
import NiceModal from '@ebay/nice-modal-react';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProjectIssue,
	useUpdateProjectIssue,
} from '@manage-easy/sdk/hooks/projectIssues';
import { ProjectIssueEntity, ProjectIssueType } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';
import { useCallback } from 'react';
import { ProjectIssueDescriptionsWidget } from './description';

type FormState = ProjectIssueEntity;

export const ProjectConstructionIssuePageInner = ({ id }: { id: number }) => {
	const { data: issue } = useGetProjectIssue(id);
	const { mutateAsync: updateProjectIssue, isPending } =
		useUpdateProjectIssue();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectIssue({ id, data: values });
		},
		[id, updateProjectIssue],
	);

	return (
		<div className="flex flex-col gap-5">
			<SingleWidget className="pb-[16px]" title="Основные">
				{issue && (
					<EditableDefinitionList
						className="size-full px-[24px] pt-[16px]"
						responsive
						nameMaxWidth={225}
						entity={issue}
						onSave={onSave}
						isLoading={isPending}
						items={[
							{
								name: 'Название',
								content: issue.title,
								form: (
									<TextInputEditableField<FormState>
										path="title"
										placeholder="Введите название"
									/>
								),
								paths: ['title'],
							},
							{
								name: 'Тип',
								content:
									issue.type === ProjectIssueType.Defect
										? 'Дефект'
										: 'Предписание',
							},
							{
								name: 'Дедлайн',
								content: formatDateDefault(issue.dueDate),
								form: <DatePickerEditableField<FormState> path="dueDate" />,
								paths: ['dueDate'],
							},
							{
								name: 'Исправлено',
								content: issue.resolvedAt
									? formatDateDefault(issue.resolvedAt)
									: undefined,
								form: <DatePickerEditableField<FormState> path="resolvedAt" />,
								paths: ['resolvedAt'],
							},
							{
								name: 'Выявлено',
								content: issue.revealedAt
									? formatDateDefault(issue.revealedAt)
									: undefined,
								form: <DatePickerEditableField<FormState> path="revealedAt" />,
								paths: ['revealedAt'],
							},
							{
								name: 'Работа',
								content: (
									<LinkButton
										view="flat-action"
										href="#"
										onClick={() =>
											NiceModal.show(ProjectWorkDetailsModal, {
												workId: issue.projectWorkId,
											})
										}
									>
										{issue.projectWorkTitle}
									</LinkButton>
								),
							},
						]}
					/>
				)}
			</SingleWidget>
			<ProjectIssueDescriptionsWidget
				issueId={id}
				description={issue?.description ?? ''}
			/>
		</div>
	);
};
