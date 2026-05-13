import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowDownToLine,
	ArrowUpRightFromSquare,
	ClockArrowRotateLeft,
	Copy,
	CopyArrowRight,
	FileArrowUp,
	PencilToLine,
	TrashBin,
} from '@gravity-ui/icons';
import { DropdownMenuItem, Icon } from '@gravity-ui/uikit';
import type { StorageItemEntity } from '@manage-easy/sdk/types';
import { forwardRef, memo } from 'react';

import { useAbility } from '@/lib/casl/components/ability.provider';
import { FileType } from '@/lib/file-type';
import { routes } from '@/lib/routes';
import { successToast } from '@/lib/toaster';
import { downloadZip } from '@/utils/download-zip';
import { dynamicComponent } from '@/utils/dynamic-component';
import { saveFile } from '@/utils/save-file';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from '@manage-easy/ui';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useUser } from '../providers/session.provider';
import { FileCard } from './file-card';

const FilePDFModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/file-pdf').then((e) => e.FilePDFModal),
	{
		ssr: false,
	},
);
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

const StorageItemCard = forwardRef<
	HTMLDivElement,
	{
		item: Pick<
			StorageItemEntity,
			'id' | 'title' | 'isSystem' | 'projectWorkId' | 'projectStageId'
		> & {
			description: string;
			type: FileType | 'folder';
			src?: string;
			extension?: string;
			url: string;
		};
		setFolderId: (folderId: number) => void;
		folderId: number;
		actions?: DropdownMenuItem[];
		projectMediaFilesId: number | null | undefined;
		selected: boolean;
		onClick?: () => void;
	}
>(
	(
		{
			item,
			setFolderId,
			folderId,
			actions,
			projectMediaFilesId,
			selected,
			onClick,
		},
		ref,
	) => {
		const user = useUser();
		const router = useRouter();
		const ability = useAbility();

		async function handleDownload() {
			const controller = new AbortController();
			const toastId = toast.loading('Начинается скачивание...', {
				action: {
					label: 'Отменить',
					onClick: () => controller.abort(),
				},
			});

			try {
				if (item.type !== 'folder') {
					await saveFile(item.url, item.title);
					toast.success('Файл успешно загружен!', {
						id: toastId,
						action: null,
					});
				} else {
					await downloadZip({
						apiUrl: `folders/${item.id}/download-zip`,
						signal: controller.signal,
					});
					toast.success('Папка успешно загружена!', {
						id: toastId,
					});
				}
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
			await NiceModal.show(FolderModal, {
				actionType: 'move',
				moveItem: {
					id: item.id,
					title: item.title,
					type: item.type === 'folder' ? 'folder' : 'file',
					itemType: item.type === 'folder' ? 'folder' : 'file',
				},
				item: {
					id: item.id,
					title: item.title,
					type: item.type === 'folder' ? 'folder' : 'file',
					itemType: item.type === 'folder' ? 'folder' : 'file',
				},
				currentFolderId: folderId,
			});
		}

		async function handleCopy() {
			await NiceModal.show(FolderModal, {
				actionType: 'copy',
				moveItem: {
					id: item.id,
					title: item.title,
					type: item.type === 'folder' ? 'folder' : 'file',
					itemType: item.type === 'folder' ? 'folder' : 'file',
				},
				item: {
					id: item.id,
					title: item.title,
					type: item.type === 'folder' ? 'folder' : 'file',
					itemType: item.type === 'folder' ? 'folder' : 'file',
				},
				currentFolderId: folderId,
			});
		}

		async function handleFileHistory() {
			await NiceModal.show(FileVersionsModal, { fileId: item.id });
		}

		async function handleCreateFileVersion() {
			await NiceModal.show(CreateFileVersionDialog, { fileId: item.id });
		}

		async function handleDelete() {
			if (item.type === 'folder') {
				await NiceModal.show(DeleteFolderDialog, { folderId: item.id });
			} else {
				await NiceModal.show(DeleteFileDialog, { fileId: item.id });
			}
		}

		async function handleRename() {
			if (item.type !== 'folder') {
				await NiceModal.show(RenameFileDialog, {
					fileId: item.id,
					title: item.title.includes(item?.extension ?? '')
						? item.title.slice(0, -(item?.extension ?? '').length)
						: item.title,
				});
			} else {
				await NiceModal.show(RenameFolderModal, {
					folderId: item.id,
					title: item.title,
				});
			}
		}

		function copyToClipboard() {
			navigator.clipboard
				.writeText(
					`${process.env.NEXT_PUBLIC_BASE_URL}${routes.storageFile(item.id)}`,
				)
				.then(() => {
					successToast('file-url', 'Ссылка скопирована в буфер обмена');
				});
		}

		return (
			<>
				<ContextMenu>
					<ContextMenuTrigger>
						<FileCard
							shadow
							ref={ref}
							selected={selected}
							type={item.type}
							actions={[
								// {
								//   iconStart: <Icon className="mr-1.5" data={CircleInfo} size={16} />,
								//   action: () => {
								//     setCurrentFile(item)
								//   },
								//   text: 'Информация',
								// },
								{
									iconStart: (
										<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
									),
									action: handleDownload,
									text: 'Скачать',
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={PencilToLine} size={16} />
									),
									action: handleRename,
									text: 'Переименовать',
									hidden: item.isSystem,
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={CopyArrowRight} size={16} />
									),
									action: handleMove,
									text: 'Переместить',
									hidden: item.isSystem,
								},
								{
									iconStart: <Icon className="mr-1.5" data={Copy} size={16} />,
									action: handleCopy,
									text: 'Копировать',
									hidden: item.isSystem,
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
									hidden: item.type === 'folder',
								},
								{
									iconStart: (
										<Icon className="mr-1.5" data={FileArrowUp} size={16} />
									),
									action: handleCreateFileVersion,
									text: 'Загрузить версию',
									hidden: item.type === 'folder',
								},
								{
									iconStart: <Icon className="mr-1.5" data={Copy} size={16} />,
									action: copyToClipboard,
									text: 'Скопировать ссылку',
									hidden: item.type === 'folder',
								},
								{
									iconStart: (
										<Icon
											className="mr-1.5"
											data={ArrowUpRightFromSquare}
											size={16}
										/>
									),
									action: () =>
										window.open(
											routes.storageFile(item.id),
											'_blank',
											'noopener,noreferrer',
										),
									text: 'Открыть',
									hidden: item.type === 'folder',
								},
								// {
								//   iconStart: (
								//     <Icon className="mr-1.5" data={Archive} size={16} />
								//   ),
								//   action: () => archiveFile(item.id),
								//   text: 'Архивировать',
								//   hidden: item.type !== 'file',
								// },
								...(actions ?? []),
								{
									iconStart: (
										<Icon className="mr-1.5" data={TrashBin} size={16} />
									),
									action: handleDelete,
									theme: 'danger' as const,
									hidden:
										item.isSystem && projectMediaFilesId && user.isAdmin
											? false
											: !ability.can(
													'delete',
													item.type === 'folder' ? 'Folder' : 'File',
												) || item.isSystem,
									text: 'Удалить',
								},
							]}
							description={item.description}
							src={item.src}
							title={item.title}
							onClick={() => {
								onClick?.();
								if (item.extension?.includes('pdf')) {
									NiceModal.show(FilePDFModal, {
										url: item.url,
										title: item.title,
									});
								}
								if (item.type === 'folder') {
									setFolderId(item.id);
								}
								if (
									item.type !== 'folder' &&
									!item.extension?.includes('pdf') &&
									!item.src
								) {
									router.push(routes.storageFile(item.id));
								}
							}}
							onDoubleClick={() => {
								return;
								// return item.type === 'folder'
								// 	? setFolderId(item.id)
								// 	: saveFile(item.url, item.title);
							}}
						/>
					</ContextMenuTrigger>
					<ContextMenuContent>
						<ContextMenuItem onClick={handleDownload}>
							<Icon className="mr-1.5" data={ArrowDownToLine} />
							Скачать
						</ContextMenuItem>
						{!item.isSystem && (
							<ContextMenuItem onClick={handleRename}>
								<Icon className="mr-1.5" data={PencilToLine} />
								Переименовать
							</ContextMenuItem>
						)}
						{!item.isSystem && (
							<ContextMenuItem onClick={handleMove}>
								<Icon className="mr-1.5" data={CopyArrowRight} /> Переместить
							</ContextMenuItem>
						)}
						{!item.isSystem && (
							<ContextMenuItem onClick={handleCopy}>
								<Icon className="mr-1.5" data={Copy} /> Копировать
							</ContextMenuItem>
						)}
						{item.type !== 'folder' && (
							<ContextMenuItem onClick={handleFileHistory}>
								<Icon className="mr-1.5" data={ClockArrowRotateLeft} /> История
								изменений
							</ContextMenuItem>
						)}
						{item.type !== 'folder' && (
							<ContextMenuItem onClick={handleCreateFileVersion}>
								<Icon className="mr-1.5" data={FileArrowUp} /> Загрузить версию
							</ContextMenuItem>
						)}
						{item.type !== 'folder' && (
							<>
								<ContextMenuItem onClick={copyToClipboard}>
									<Icon className="mr-1.5" data={Copy} />
									Скопировать ссылку
								</ContextMenuItem>
								<ContextMenuItem
									onClick={() =>
										window.open(
											routes.storageFile(item.id),
											'_blank',
											'noopener,noreferrer',
										)
									}
								>
									<Icon className="mr-1.5" data={ArrowUpRightFromSquare} />
									Открыть
								</ContextMenuItem>
							</>
						)}
						{!item.isSystem && <ContextMenuSeparator />}
						{(!item.isSystem ||
							(item.isSystem && projectMediaFilesId && user.isAdmin)) && (
							<ContextMenuItem className="text-red-500" onClick={handleDelete}>
								<Icon className="mr-1.5" data={TrashBin} />
								Удалить
							</ContextMenuItem>
						)}
					</ContextMenuContent>
				</ContextMenu>
			</>
		);
	},
);

const MemorizedStorageItemCard = memo(StorageItemCard);

export { MemorizedStorageItemCard as StorageItemCard };
