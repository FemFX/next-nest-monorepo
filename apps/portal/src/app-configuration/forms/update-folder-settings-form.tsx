import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, Select } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useUpdateFolder } from '@manage-easy/sdk/hooks/folders';
import type { FolderTreeEntity, UpdateFolderDto } from '@manage-easy/sdk/types';
import { updateFolderDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { errorToast, successToast } from '@/lib/toaster';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { useState } from 'react';

const fileTypesOptions = [
	{ content: 'Все файлы', value: '*' },
	{ content: 'Изображения', value: 'image/*' },
	{ content: 'Видео', value: 'video/*' },
	{ content: 'Текстовые форматы', value: 'text/*' },
	{
		content: 'Архивы',
		value:
			'application/zip,application/x-rar-compressed,application/x-7z-compressed',
	},
	{
		content: 'Презентации',
		value:
			'application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation',
	},
	{
		content: 'Таблицы',
		value:
			'application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	},
];

export const UpdateFolderSettingsForm = ({
	folderId,
	folder,
	onSuccess,
}: {
	folderId: number;
	folder: Pick<
		FolderTreeEntity,
		'allowedFileTypes' | 'canCreateFiles' | 'canCreateFolders'
	>;
	onSuccess?: () => void;
}) => {
	const [canCreateFolders, setCanCreateFolders] = useState(
		folder.canCreateFolders,
	);
	const [canCreateFiles, setCanCreateFiles] = useState(folder.canCreateFiles);

	const form = useForm<UpdateFolderDto>({
		resolver: zodResolver(updateFolderDtoSchema),
		mode: 'onChange',
		defaultValues: {
			allowedFileTypes: folder.allowedFileTypes || [],
			canCreateFiles: folder.canCreateFiles,
			canCreateFolders: folder.canCreateFolders,
		},
	});

	const { mutateAsync: updateFolder } = useUpdateFolder({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
				successToast('folders-update-success', 'Настройки успешно обновлены');
			},
			onError: () => {
				errorToast('folders-update-error', 'Не удалось обновить настройки');
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				updateFolder({
					id: folderId,
					data: {
						...data,
						canCreateFolders,
						canCreateFiles,
					},
				})
			}
		>
			<FormField label="Создание папок">
				<SegmentedRadioGroup
					size="m"
					name="canCreateFolders"
					onUpdate={(value) => setCanCreateFolders(value === 'true')}
					value={canCreateFolders ? 'true' : 'false'}
					options={[
						{ value: 'false', content: 'Запрещено' },
						{ value: 'true', content: 'Разрешено' },
					]}
				/>
			</FormField>
			<FormField label="Создание файлов">
				<SegmentedRadioGroup
					size="m"
					name="canCreateFiles"
					onUpdate={(value) => setCanCreateFiles(value === 'true')}
					value={canCreateFiles ? 'true' : 'false'}
					options={[
						{ value: 'false', content: 'Запрещено' },
						{ value: 'true', content: 'Разрешено' },
					]}
				/>
			</FormField>
			{canCreateFiles && (
				<FormField
					label="Типы файлов"
					labelHelpPopover="Типы файлов, которые можно загружать в эту папку"
				>
					<Select
						defaultValue={form.getValues('allowedFileTypes')}
						multiple
						control={form.control}
						name="allowedFileTypes"
						options={fileTypesOptions}
						size="m"
						width="auto"
						onUpdate={(values) => {
							if (values && values[values.length - 1] === '*') {
								form.setValue('allowedFileTypes', ['*']);
							}
							if (values && values?.length > 1 && values[0] === '*') {
								form.setValue(
									'allowedFileTypes',
									(values as unknown as string[]).filter(
										(value) => value !== '*',
									),
								);
							}
						}}
					/>
				</FormField>
			)}
		</FormWrapper>
	);
};
