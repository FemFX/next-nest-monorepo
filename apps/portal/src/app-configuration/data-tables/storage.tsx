import { Column, DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';
import { formatFileSize } from '@manage-easy/utils';

import { StorageItemsCollectionWrapper } from '@/app-configuration/collection-wrappers/storage-items-collection-wrapper';
import { StorageItemTitle } from '@/app-configuration/data-table-columns/storage-item-title';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { getFileTypeName } from '@/app/(authenticated)/storage/_components/utils/mime-type';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { mimeTypeToFileType } from '@/lib/file-type';
import { routes } from '@/lib/routes';
import { downloadZip } from '@/utils/download-zip';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import {
	ArrowDownToLine,
	ClockArrowRotateLeft,
	Copy,
	CopyArrowRight,
	Eye,
	FileArrowUp,
	PencilToLine,
	TrashBin,
} from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { toast } from 'sonner';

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

type Item = {
	id: number;
	title: string;
	type: string;
	typeFormatted: string;
	size: string;
	url: string;
	src: string | undefined;
	foldersCount: number;
	filesCount: number;
	isSystem: boolean;
	createdAt: number | Date;
	updatedAt: number | Date;
	extension: string;
};

export function StorageDataTable({
	folderId,
	setFolderId,
}: {
	folderId: number;
	setFolderId: (folderId: number) => void;
}) {
	const router = useRouter();
	const ability = useAbility();
	const { data: items, isLoading } = useGetStorageItems(
		{ folderId },
		{
			query: {
				placeholderData: (prev) => prev,
				select: (data) =>
					data.items.map(
						(item) =>
							({
								id: item.id,
								title:
									item.type === 'folder'
										? item.title
										: `${item.title}${!item.title.includes(item.object?.extension ?? '') ? `${item.object?.extension ?? ''}` : ''}`,
								type:
									item.type === 'folder'
										? 'folder'
										: mimeTypeToFileType(item.object?.mimeType ?? ''),
								typeFormatted:
									item.type === 'folder'
										? 'Папка'
										: getFileTypeName(item.object?.mimeType ?? ''),
								size: formatFileSize(BigInt(item.size), true, 2),
								url: item.object ? getStorageObjectViewUrl(item.object.id) : '',
								foldersCount: item.foldersCount,
								filesCount: item.filesCount,
								createdAt: item.createdAt,
								updatedAt: item.updatedAt,
								extension: item.object?.extension ?? '',
								src:
									item.type === 'file'
										? item.object?.hasThumbnail
											? getStorageObjectViewUrl(`thumbnails/${item.object.id}`)
											: undefined
										: undefined,
								isSystem: item.isSystem,
							}) satisfies Item,
					),
			},
		},
	);

	async function handleDownload(item: Item) {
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
				toast.success('Файл успешно загружен!', { id: toastId, action: null });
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

	async function handleMove(item: Item) {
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

	async function handleCopy(item: Item) {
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

	async function handleFileHistory(item: Item) {
		await NiceModal.show(FileVersionsModal, { fileId: item.id });
	}

	async function handleCreateFileVersion(item: Item) {
		await NiceModal.show(CreateFileVersionDialog, { fileId: item.id });
	}

	async function handleDelete(item: Item) {
		if (item.type === 'folder') {
			await NiceModal.show(DeleteFolderDialog, { folderId: item.id });
		} else {
			await NiceModal.show(DeleteFileDialog, { fileId: item.id });
		}
	}

	async function handleRename(item: Item) {
		if (item.type !== 'folder') {
			await NiceModal.show(RenameFileDialog, {
				fileId: item.id,
				title: item.title.includes(item.extension)
					? item.title.slice(0, -item.extension.length)
					: item.title,
			});
		} else {
			await NiceModal.show(RenameFolderModal, {
				folderId: item.id,
				title: item.title,
			});
		}
	}

	const columns = useMemo<Column<Item>[]>(
		() => [
			{
				field: 'title',
				headerName: 'Название',
				cellRenderer: StorageItemTitle,
				minWidth: 500,
				getQuickFilterText: ({ value }) => value,
			},
			{
				field: 'typeFormatted',
				headerName: 'Тип',
				// width: 250
			},
			{
				field: 'size',
				headerName: 'Размер',
				// width: 120
			},
			{
				field: 'foldersCount',
				headerName: 'Папки',
				cellRenderer: ({ value }: { value?: number }) =>
					value ? value : EmptyColumnSymbol,
				// width: 120,
			},
			{
				field: 'filesCount',
				headerName: 'Файлы',
				cellRenderer: ({ value }: { value?: number }) =>
					value ? value : EmptyColumnSymbol,
				// width: 120,
			},
			...defaultMetaColumns,
		],
		[],
	);

	return (
		<StorageItemsCollectionWrapper
			className="size-full"
			folderId={folderId}
			isEmpty={!isLoading && items?.length === 0}
			borderNone
		>
			<DataTable<Item>
				gridId="storage-objects"
				// bulkActions="external"
				getRowId={(row) => row.data.id.toString()}
				actions={(row) => [
					{
						text: 'Открыть',
						action: () => router.push(routes.storageFile(row.id)),
						iconStart: <Icon data={Eye} size={15} />,
						hidden: row.type === 'folder',
					},
					{
						iconStart: (
							<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
						),
						action: () => handleDownload(row),
						text: 'Скачать',
					},
					{
						iconStart: (
							<Icon className="mr-1.5" data={PencilToLine} size={16} />
						),
						action: () => handleRename(row),
						text: 'Переименовать',
						hidden: row.isSystem,
					},
					{
						iconStart: (
							<Icon className="mr-1.5" data={CopyArrowRight} size={16} />
						),
						action: () => handleMove(row),
						text: 'Переместить',
						hidden: row.isSystem,
					},
					{
						iconStart: <Icon className="mr-1.5" data={Copy} size={16} />,
						action: () => handleCopy(row),
						text: 'Копировать',
						hidden: row.isSystem,
					},
					{
						iconStart: (
							<Icon className="mr-1.5" data={ClockArrowRotateLeft} size={16} />
						),
						action: () => handleFileHistory(row),
						text: 'История изменений',
						hidden: row.type === 'folder',
					},
					{
						iconStart: <Icon className="mr-1.5" data={FileArrowUp} size={16} />,
						action: () => handleCreateFileVersion(row),
						text: 'Загрузить версию',
						hidden: row.type === 'folder',
					},
					// {
					//   iconStart: (
					//     <Icon className="mr-1.5" data={Archive} size={16} />
					//   ),
					//   action: () => archiveFile(row.id),
					//   text: 'Архивировать',
					//   hidden: row.type !== 'file',
					// },
					// ...(actions ?? []),
					{
						iconStart: <Icon className="mr-1.5" data={TrashBin} size={16} />,
						action: () => handleDelete(row),
						theme: 'danger' as const,
						hidden:
							!ability.can(
								'delete',
								row.type === 'folder' ? 'Folder' : 'File',
							) || row.isSystem,
						text: 'Удалить',
					},
				]}
				loading={isLoading}
				data={items ?? []}
				columns={columns}
				onRowDoubleClicked={async (event) => {
					if (event.data) {
						if (event.data.type !== 'folder') {
							await saveFile(event.data.url ?? '', event.data.title);
						} else {
							setFolderId(event.data.id);
						}
					}
				}}
			/>
		</StorageItemsCollectionWrapper>
	);
}
