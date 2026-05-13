'use client';

import { DatePicker, zodResolver } from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	type CreateSupplyRequestDto,
	SupplyRequestStatus,
} from '@manage-easy/sdk/types';
import { createSupplyRequestDtoSchema } from '@manage-easy/sdk/zod';

import { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { useCreateSupplyRequest } from '@manage-easy/sdk/hooks/supplyRequests';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);

export function CreateSupplyRequestForm({
	onSuccess,
	projectId,
}: { onSuccess?: () => void; projectId: number }) {
	const [content, setContent] = useState('');
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const form = useForm<CreateSupplyRequestDto>({
		resolver: zodResolver(createSupplyRequestDtoSchema),
		mode: 'onChange',
		defaultValues: {
			content: '',
			projectId,
			status: SupplyRequestStatus.New,
			attachments: [],
		},
	});
	const { mutateAsync: createSupplyRequest } = useCreateSupplyRequest({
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
				createSupplyRequest({ data: { ...data, attachments, content } })
			}
		>
			<FormField required label="Что заказать">
				<MarkdownEditor
					className="rounded-[12px] !border !border-black/10 p-2"
					defaultValue={content ?? ''}
					onChange={(e) => {
						setContent(e);
						form.setValue('content', e);
					}}
				/>
				{/* <TextArea
					control={form.control}
					name="content"
					minRows={5}
					placeholder="Опишите, что необходимо заказать"
				/> */}
			</FormField>
			<FormField label="Когда нужно">
				<DatePicker
					className="w-full!"
					control={form.control}
					name="deadline"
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
		</FormWrapper>
	);
}
