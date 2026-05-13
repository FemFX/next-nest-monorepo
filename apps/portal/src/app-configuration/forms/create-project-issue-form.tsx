import { useState } from 'react';

import { zodResolver } from '@manage-easy/hook-forms';
import {
	DatePicker,
	FormField,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type {
	CreateProjectIssueDto,
	ProjectIssueType,
} from '@manage-easy/sdk/types';
import { createProjectIssueDtoSchema } from '@manage-easy/sdk/zod';

import { ProjectWorkSelect } from '@/app-configuration/form-controls/project-work';
import type { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { useCreateProjectIssue } from '@manage-easy/sdk/hooks/projectIssues';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useQueryClient } from '@tanstack/react-query';

export function CreateProjectIssueForm({
	onSuccess,
	projectId,
	workId: initialWorkId,
	type,
}: {
	onSuccess?: () => void;
	projectId: number;
	workId?: number;
	type: ProjectIssueType;
}) {
	const [workId, setWorkId] = useState(initialWorkId ?? null);
	const queryClient = useQueryClient();
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const form = useForm<CreateProjectIssueDto>({
		resolver: zodResolver(createProjectIssueDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type,
			attachments: [],
		},
	});

	const { mutateAsync: createProjectIssue } = useCreateProjectIssue({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={async (data) => {
				if (workId) {
					await createProjectIssue({
						workId,
						data: {
							...data,
							attachments: attachments.map((e) => ({
								title: e.title,
								objectId: e.objectId,
							})),
						},
					});
				}
			}}
		>
			<FormField required label="Работа">
				<ProjectWorkSelect
					className="w-full!"
					size="l"
					disabled={!!initialWorkId}
					projectId={projectId}
					value={workId ? [workId.toString()] : []}
					onUpdate={(value) =>
						setWorkId(value.length > 0 ? Number(value[0]) : null)
					}
					placeholder="Выберите работу"
				/>
			</FormField>
			<FormField
				required
				label="Название"
				labelHelpPopover="Краткая суть проблемы"
			>
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					minRows={4}
					name="description"
					placeholder="Введите описание"
				/>
			</FormField>

			<FormField label="Дата обнаружения" required>
				<DatePicker
					className="w-full"
					control={form.control}
					name="revealedAt"
				/>
			</FormField>
			<FormField required label="Исправить до">
				<DatePicker className="w-full" control={form.control} name="dueDate" />
			</FormField>
			<FormField label="Вложения">
				<AttachmentsPreviewSection
					attachments={attachments}
					setAttachments={setAttachments}
					limit={3}
					small
					smallGrid
					hideHeader
				/>
			</FormField>
		</FormWrapper>
	);
}
