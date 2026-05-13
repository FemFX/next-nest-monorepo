'use client';

import { MemorizedFilePreview } from '@/components/(storage)/file-card';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { UserLink } from '@/components/ui/user-link';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowDownToLine,
	ClockArrowRotateLeft,
	Copy,
	CopyArrowRight,
	EllipsisVertical,
	FileArrowUp,
	TrashBin,
} from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';
import {
	EditableDefinitionList,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import { useGetFile, useUpdateFile } from '@manage-easy/sdk/hooks/files';
import { FileEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatFileSize } from '@manage-easy/utils';
import { useCallback } from 'react';
import { toast } from 'sonner';
import { getFileTypeName } from '../../../_components/utils/mime-type';

const FolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/folder-manager').then(
		(e) => e.FolderModal,
	),
);
const DeleteFileDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-file').then(
		(e) => e.DeleteFileDialog,
	),
);
const DeleteFolderDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-folder').then(
		(e) => e.DeleteFolderDialog,
	),
);
const RenameFileDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/rename-file').then(
		(e) => e.RenameFileDialog,
	),
);
const RenameFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/rename-folder').then(
		(e) => e.RenameFolderModal,
	),
);
const FileVersionsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/file-versions').then(
		(e) => e.FileVersionsModal,
	),
);
const CreateFileVersionDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/create-file-version').then(
		(e) => e.CreateFileVersionDialog,
	),
);

type FormState = FileEntity;

export const FilePageInner = ({ id }: { id: number }) => {
	const ability = useAbility();
	const { data: file } = useGetFile(id);
	const { mutateAsync: updateFile, isPending } = useUpdateFile();
	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateFile({ id, data: values });
		},
		[id, updateFile],
	);

	if (!file) {
		return null;
	}
	const src = file.object?.hasThumbnail
		? getStorageObjectViewUrl(`thumbnails/${file.object.id}`)
		: undefined;

	async function handleDownload() {
		const controller = new AbortController();
		const toastId = toast.loading('Начинается скачивание...', {
			action: {
				label: 'Отменить',
				onClick: () => controller.abort(),
			},
		});

		try {
			if (file) {
				await saveFile(getStorageObjectViewUrl(file.object.id), file.title);
			}
			toast.success('Файл успешно загружен!', { id: toastId, action: null });
		} catch (error: unknown) {
			if (error instanceof Error) {
				if (error.name === 'AbortError') {
					console.log('Скачивание отменено');
				} else {
					console.error('Ошибка при загрузке:', error.message);
				}
			} else {
				console.error('Неизвестная ошибка при загрузке:', error);
			}
		}
	}
	async function handleMove() {
		if (file) {
			await NiceModal.show(FolderModal, {
				actionType: 'move',
				moveItem: {
					id: file.id,
					title: file.title,
					type: 'file',
					itemType: 'file',
				},
				item: {
					id: file.id,
					title: file.title,
					type: 'file',
					itemType: 'file',
				},
				currentFolderId: file.folderId,
			});
		}
	}

	async function handleCopy() {
		if (file) {
			await NiceModal.show(FolderModal, {
				actionType: 'copy',
				moveItem: {
					id: file.id,
					title: file.title,
					type: 'file',
					itemType: 'file',
				},
				item: {
					id: file.id,
					title: file.title,
					type: 'file',
					itemType: 'file',
				},
				currentFolderId: file.folderId,
			});
		}
	}

	async function handleFileHistory() {
		if (file) {
			await NiceModal.show(FileVersionsModal, { fileId: file.id });
		}
	}

	async function handleCreateFileVersion() {
		if (file) {
			await NiceModal.show(CreateFileVersionDialog, { fileId: file.id });
		}
	}

	async function handleDelete() {
		if (file) {
			await NiceModal.show(DeleteFileDialog, { fileId: file.id });
		}
	}
	return (
		<>
			<HeaderNavBar
				title={file.title}
				top={{
					right: (
						<DropdownMenu
							items={[
								{
									iconStart: (
										<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
									),
									action: handleDownload,
									text: 'Скачать',
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={CopyArrowRight} size={16} />
									),
									action: handleMove,
									text: 'Переместить',
									hidden: file.isSystem,
								},
								{
									iconStart: <Icon className="mr-1.5" data={Copy} size={16} />,
									action: handleCopy,
									text: 'Копировать',
									hidden: file.isSystem,
								},
								{
									iconStart: (
										<Icon
											className="mr-1.5"
											data={ClockArrowRotateLeft}
											size={16}
										/>
									),
									action: handleFileHistory,
									text: 'История изменений',
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={FileArrowUp} size={16} />
									),
									action: handleCreateFileVersion,
									text: 'Загрузить версию',
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={TrashBin} size={16} />
									),
									action: handleDelete,
									theme: 'danger' as const,
									hidden: !ability.can('delete', 'File') || file.isSystem,
									text: 'Удалить',
								},
							]}
							size="m"
							renderSwitcher={(props) => (
								<div className="flex-none">
									<Button {...props} view="flat" size="m">
										<Icon data={EllipsisVertical} size={16} />
									</Button>
								</div>
							)}
						/>
					),
				}}
			/>
			<div className="size-full flex flex-col items-center gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
				<a
					className="flex h-full items-center"
					data-fancybox={src ? 'gallery' : undefined}
					href={src}
				>
					<MemorizedFilePreview
						previewData={src}
						extension={
							file.title.includes('.') ? file.title.split('.').pop() : undefined
						}
						isFolder={false}
						url={src}
						small
					/>
				</a>
				<EditableDefinitionList
					entity={file}
					onSave={onSave}
					isLoading={isPending}
					items={[
						{
							name: 'Название',
							content: file.title,
							form: (
								<TextInputEditableField<FormState> path="title" name="title" />
							),
							paths: ['title'],
						},
						{
							name: 'Описание',
							content: file.description,
						},
						{
							name: 'Системный',
							content: file.isSystem ? 'Да' : 'Нет',
						},
						{
							name: 'Размер',
							content: formatFileSize(BigInt(file.object.size), true, 2),
						},
						{
							name: 'Тип',
							content: getFileTypeName(file.object?.mimeType ?? ''),
						},
						{
							name: 'Создатель',
							content: file.owner ? <UserLink user={file.owner} /> : undefined,
						},

						{
							name: 'Дата загрузки',
							content: formatDateDefault(file.uploadedAt),
						},
						{
							name: 'Дата обновления',
							content: formatDateDefault(file.uploadedAt),
						},
					]}
				/>
			</div>
		</>
	);
};
