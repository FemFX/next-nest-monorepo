import { Select, zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import type {
	CreateConfigurationDocumentTemplateDto,
	CreateFileDto,
	StorageObjectEntity,
} from '@manage-easy/sdk/types';
import { createConfigurationDocumentTemplateDtoSchema } from '@manage-easy/sdk/zod';

import { FileCard } from '@/components/(storage)/file-card';
import { UploadButton } from '@/components/(storage)/upload-button';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { FileType, mimeTypeToFileType } from '@/lib/file-type';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { useCreateConfigurationDocumentTemplate } from '@manage-easy/sdk/hooks/documentTemplates';
import { formatFileSize } from '@manage-easy/utils';
import { useState } from 'react';
import { documentTemplateScopeOptions } from '../mappers/document-template-scope';

export function CreateDocumentTemplateForm({
	onSuccess,
}: {
	onSuccess?: () => void;
}) {
	const [file, setFile] = useState<CreateFileDto | undefined>(undefined);
	const [object, setObject] = useState<StorageObjectEntity | undefined>(
		undefined,
	);

	const form = useForm<CreateConfigurationDocumentTemplateDto>({
		resolver: zodResolver(createConfigurationDocumentTemplateDtoSchema),
		mode: 'onChange',
	});

	const { mutateAsync: createDocumentTemplate } =
		useCreateConfigurationDocumentTemplate({
			mutation: {
				onSuccess: async () => {
					form.reset();
					setFile(undefined);
					setObject(undefined);
					onSuccess?.();
				},
			},
		});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => {
				if (file) {
					return createDocumentTemplate({ data: { ...data, file } });
				}
			}}
		>
			<FormField label="Раздел" required>
				<Select
					options={documentTemplateScopeOptions}
					control={form.control}
					name="scope"
				/>
			</FormField>
			<FormField label="Название" required>
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField label="Файл" required>
				<div className="grid grid-cols-2 gap-4">
					<div className="flex flex-col gap-4">
						{file && object && (
							<FileCard
								description={formatFileSize(Number(object.size), true, 2)}
								type={
									object.mimeType
										? mimeTypeToFileType(object.mimeType)
										: FileType.Unknown
								}
								// className={cn('col-span-2', classNames)}
								title={file.title}
								src={getStorageObjectViewUrl(object.id)}
								// actions={
								// 	[
								// 		{
								// 			iconStart: <Icon className="mr-1.5" data={PencilToLine} size={16} />,
								// 			action: () =>
								// 				NiceModal.show(RenameAttachmentPreviewDialog, {
								// 					title: attachment.title,
								// 					onConfirm: (newTitle: string) => onRename(newTitle),
								// 				}),
								// 			text: 'Переименовать',
								// 		},
								// 		{
								// 			text: 'Удалить',
								// 			action: onDelete,
								// 			theme: 'danger',
								// 			iconStart: <Icon className="mr-1.5" data={TrashBin} size={16} />,
								// 		},
								// 	]
								// }
								// size={small ? 's' : undefined}
							/>
						)}
						<UploadButton
							options={{
								accept: {
									'application/msword': ['.doc'],
									'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
										['.docx'],
								},
							}}
							onSuccess={(objects) => {
								const object = objects[0];
								setFile({
									objectId: object.id,
									title: object.originalFilename,
								});
								form.setValue('file', {
									objectId: object.id,
									title: object.originalFilename,
								});
								setObject(object);
							}}
							size="m"
							view={object ? 'outlined-action' : 'action'}
						>
							{object ? 'Загрузить другой шаблон' : 'Загрузить шаблон'}
						</UploadButton>
					</div>
				</div>
			</FormField>
		</FormWrapper>
	);
}
