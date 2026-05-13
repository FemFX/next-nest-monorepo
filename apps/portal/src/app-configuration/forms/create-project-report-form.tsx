import { useState } from 'react';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProjectReport } from '@manage-easy/sdk/hooks/projectReports';
import type { CreateProjectReportDto } from '@manage-easy/sdk/types';
import { createProjectReportDtoSchema } from '@manage-easy/sdk/zod';

import { ProjectWorkSelect } from '@/app-configuration/form-controls-hooked/project-work';
import type { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { RangeDatePicker } from '@gravity-ui/date-components';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import dynamic from 'next/dynamic';
import { ProjectStageSelect } from '../form-controls-hooked/project-stage';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);

export function CreateReportForm({
	onSuccess,
	projectId,
}: {
	onSuccess?: () => void;
	projectId: number;
}) {
	const [type, setType] = useState<'work' | 'stage'>('work');
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const [description, setDescription] = useState('');
	const form = useForm<CreateProjectReportDto>({
		resolver: zodResolver(createProjectReportDtoSchema),
		mode: 'onChange',
		defaultValues: {
			attachments: [],
		},
	});

	const { mutateAsync: createProjectForemanReport } = useCreateProjectReport({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createProjectForemanReport({
					projectId,
					data: {
						...data,
						attachments: attachments.map((attachment) => ({
							title: attachment.title,
							objectId: attachment.objectId,
						})),
						description,
					},
				})
			}
		>
			<SegmentedRadioGroup
				value={type}
				onUpdate={(e) => setType(e as 'work' | 'stage')}
			>
				<SegmentedRadioGroup.Option value="work">
					Работа
				</SegmentedRadioGroup.Option>
				<SegmentedRadioGroup.Option value="stage">
					Этап
				</SegmentedRadioGroup.Option>
			</SegmentedRadioGroup>
			{type === 'stage' && (
				<FormField label="Этап">
					<ProjectStageSelect
						projectId={projectId}
						control={form.control}
						name="projectStageId"
						placeholder="Выберите этап"
					/>
				</FormField>
			)}
			{type === 'work' && (
				<FormField label="Работа">
					<ProjectWorkSelect
						projectId={projectId}
						control={form.control}
						name="projectWorkId"
						placeholder="Выберите работу"
					/>
				</FormField>
			)}
			<FormField required label="Период">
				<RangeDatePicker
					size="l"
					className="w-full!"
					onUpdate={(e) => {
						if (e?.start && e.end) {
							form.setValue('from', e?.start.toDate());
							form.setValue('to', e?.end.toDate());
						}
					}}
				/>
			</FormField>

			<FormField required label="Название" labelHelpPopover="Краткая суть">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<MarkdownEditor
					className="rounded-[12px] border p-2"
					defaultValue={description ?? ''}
					onChange={setDescription}
				/>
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
			{/*<FormField label="Нужны ли материалы?">*/}
			{/*	<Switch*/}
			{/*		className="w-full"*/}
			{/*		control={form.control}*/}
			{/*		name="isMaterialsNeeded"*/}
			{/*	/>*/}
			{/*</FormField>*/}
		</FormWrapper>
	);
}
