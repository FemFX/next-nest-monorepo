import { ActionsPanel, Skeleton, useMobile } from '@gravity-ui/uikit';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuTrigger,
	For,
	ScrollArea,
	Show,
} from '@manage-easy/ui';

import { StorageItemsCollectionWrapper } from '@/app-configuration/collection-wrappers/storage-items-collection-wrapper';

import { useFilterContext } from '@/components/(storage)/filter.context';
import { StorageItemCard } from '@/components/(storage)/storage-item-card';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { useDropdownMenu } from '@/components/(storage)/use-dropdown-actions';
import Can from '@/lib/casl/components/can';
import { mimeTypeToFileType } from '@/lib/file-type';
import { errorToast, successToast } from '@/lib/toaster';
import { downloadZip } from '@/utils/download-zip';
import { dynamicComponent } from '@/utils/dynamic-component';
import { filterItems, fuseOptions } from '@/utils/fuse';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { declineWord } from '@manage-easy/decline-word';
import { useCreateFiles } from '@manage-easy/sdk/hooks/files';
import { useGetFolder } from '@manage-easy/sdk/hooks/folders';
import { formatFileSize } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useQueryState } from 'nuqs';
import { useMemo, useRef, useState } from 'react';
import Selecto from 'react-selecto';
import { toast } from 'sonner';
import { getAcceptObject } from '../../_components/tools';

export type StorageSelectedItem = {
	id: number;
	type: string;
	title: string;
	objectId?: string;
};

const NewFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-folder').then(
		(e) => e.NewFolderModal,
	),
);
const FoldersModal = dynamicComponent(() =>
	import('@/app-configuration/modals/folders-manager').then(
		(e) => e.FoldersModal,
	),
);
const DeleteStorageItemsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-storage-items').then(
		(e) => e.DeleteStorageItemsModal,
	),
);
const CreateManyMediaFileModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-many-media-file').then(
		(e) => e.CreateManyMediaFileModal,
	),
);

export function StorageGrid({
	folderId,
	setFolderId,
}: {
	folderId: number;
	setFolderId: (folderId: number) => void;
}) {
	const isMobile = useMobile();
	const containerRef = useRef<HTMLDivElement>(null);
	const actionPanelRef = useRef(null);
	const [selectedItems, setSelectedItems] = useState<Set<StorageSelectedItem>>(
		new Set(),
	);
	const [isOpen, { open, close }] = useDisclosure();

	const { data: folder } = useGetFolder(folderId, {
		query: {
			placeholderData: (prev) => prev,
			select: (data) => ({
				canCreateFolders: data.canCreateFolders,
				canCreateFiles: data.canCreateFiles,
				allowedFileTypes: data.allowedFileTypes,
				accept: getAcceptObject(data.allowedFileTypes),
				isSystem: data.isSystem,
				projectMediaFilesId: data.projectMediaFilesId,
			}),
		},
	});
	const { actions } = useDropdownMenu({
		type: folder?.projectMediaFilesId ? 'projectMediaFiles' : 'default',
		projectId: folder?.projectMediaFilesId ?? undefined,
	});

	const [query] = useQueryState('query', {
		defaultValue: '',
	});
	const { data: items, isLoading } = useGetStorageItems(
		{ folderId },
		{
			query: {
				placeholderData: (prev) => prev,
				select: (data) =>
					data.items.map((item) => ({
						id: item.id,
						title:
							item.type === 'folder'
								? item.title
								: `${item.title}${!item.title.includes(item.object?.extension ?? '') ? item.object?.extension : ''}`,
						description:
							item.type === 'folder'
								? `${(item.foldersCount ?? 0) + (item.filesCount ?? 0)} ${declineWord((item.foldersCount ?? 0) + (item.filesCount ?? 0), { base: 'файл', two: 'а', five: 'ов' })}`
								: formatFileSize(BigInt(item.size), true, 2),
						isSystem: item.isSystem,
						type:
							item.type === 'folder'
								? ('folder' as const)
								: mimeTypeToFileType(item.object?.mimeType ?? ''),
						url: item.object ? getStorageObjectViewUrl(item.object.id) : '',
						src:
							item.type === 'file'
								? item.object?.hasThumbnail
									? getStorageObjectViewUrl(`thumbnails/${item.object.id}`)
									: undefined
								: undefined,
						projectWorkId:
							item.type === 'file' ? item.projectWorkId : undefined,
						projectStageId:
							item.type === 'file' ? item.projectStageId : undefined,
						extension:
							item.type === 'file' ? item.object?.extension : undefined,
						objectId: item.object?.id,
					})),
			},
		},
	);

	const { applyFilter } = useFilterContext();

	const filteredItems = useMemo(() => {
		const initialFilter = filterItems(items ?? [], query, fuseOptions);

		return applyFilter(initialFilter);
	}, [items, query, applyFilter]);
	const { mutateAsync: createFiles } = useCreateFiles({
		mutation: {
			onSuccess: async () => {
				close();
				successToast('files-create-success', 'Файлы загружены успешно');
			},
			onError: () => {
				errorToast('files-create-error', 'Не удалось загрузить файлы');
			},
		},
	});
	async function handleDownloadMultiple(
		selectedItems: Array<StorageSelectedItem>,
	) {
		const controller = new AbortController();
		const toastId = toast.loading('Начинается скачивание...', {
			action: {
				label: 'Отменить',
				onClick: () => controller.abort(),
			},
		});

		try {
			const files = selectedItems.filter((item) => item.type !== 'folder');
			const folders = selectedItems.filter((item) => item.type === 'folder');

			for (const file of files) {
				if (file.objectId) {
					await saveFile(getStorageObjectViewUrl(file.objectId), file.title);
				}
			}

			for (const folder of folders) {
				await downloadZip({
					apiUrl: `folders/${folder.id}/download-zip`,
					signal: controller.signal,
				});
			}

			toast.success('Скачивание завершено!', { id: toastId });
		} catch (error) {
			if (error instanceof Error) {
				if (error.name === 'AbortError') {
					console.log('Скачивание отменено');
				} else {
					console.error('Ошибка при загрузке:', error.message);
					toast.error('Ошибка при загрузке файлов', { id: toastId });
				}
			} else {
				console.error('Неизвестная ошибка при загрузке:', error);
				toast.error('Ошибка при загрузке файлов', { id: toastId });
			}
		}
	}
	async function handleMove(selectedItems: Array<StorageSelectedItem>) {
		return NiceModal.show(FoldersModal, {
			selectedItems: selectedItems.map((item) => ({
				id: item.id,
				title: item.title,
				type: item.type === 'folder' ? ('folder' as const) : ('file' as const),
			})),
			currentFolderId: folderId,
		});
	}

	return (
		<StorageItemsCollectionWrapper
			className="size-full"
			folderId={folderId}
			isEmpty={!isLoading && items?.length === 0}
			accept={folder?.accept}
			canCreateFiles={folder?.canCreateFiles || !folder?.isSystem}
			canCreateFolders={folder?.canCreateFolders || !folder?.isSystem}
			borderNone
		>
			<ContextMenu>
				<ContextMenuTrigger asChild>
					<ScrollArea className="size-full">
						<div
							ref={containerRef}
							className="xs:grid-cols-2 relative grid gap-[16px] p-[24px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
						>
							<Show when={isLoading}>
								<For each={Array.from({ length: 8 })}>
									{(_, index) => (
										<Skeleton key={index} className="h-[175px] w-full" />
									)}
								</For>
							</Show>

							<Show when={!isLoading}>
								<For each={filteredItems ?? []}>
									{(item) => (
										<div
											key={`${item.type}:${item.id}`}
											data-id={item.id}
											data-type={item.type}
											className="storage-item"
										>
											<StorageItemCard
												onClick={() => setSelectedItems(new Set())}
												selected={Array.from(selectedItems).some(
													(selected) =>
														selected.id === item.id &&
														selected.type === item.type,
												)}
												item={item}
												setFolderId={setFolderId}
												folderId={folderId}
												actions={actions(item)}
												projectMediaFilesId={folder?.projectMediaFilesId}
											/>
										</div>
									)}
								</For>
							</Show>
						</div>

						<Show when={selectedItems.size > 0}>
							<div
								ref={actionPanelRef}
								className="absolute bottom-0 left-0 right-0 z-10 p-3"
							>
								<ActionsPanel
									className="action-panel"
									actions={[
										{
											id: 'delete',
											dropdown: {
												item: {
													text: 'Удалить',
													action: () =>
														NiceModal.show(DeleteStorageItemsModal, {
															items: Array.from(selectedItems),
															onSuccess: () => setSelectedItems(new Set()),
														}),
												},
											},
											button: {
												props: {
													children: 'Удалить',
													onClick: () =>
														NiceModal.show(DeleteStorageItemsModal, {
															items: Array.from(selectedItems),
															onSuccess: () => setSelectedItems(new Set()),
														}),
												},
											},
										},
										{
											id: 'download',
											dropdown: {
												item: {
													text: 'Скачать',
													action: () =>
														handleDownloadMultiple(Array.from(selectedItems)),
												},
											},
											button: {
												props: {
													children: 'Скачать',
													onClick: () =>
														handleDownloadMultiple(Array.from(selectedItems)),
												},
											},
										},
										{
											id: 'move',
											dropdown: {
												item: {
													text: 'Переместить',
													action: () => handleMove(Array.from(selectedItems)),
												},
											},
											button: {
												props: {
													children: 'Переместить',
													onClick: () => handleMove(Array.from(selectedItems)),
												},
											},
										},
										...(folder?.projectMediaFilesId
											? [
													{
														id: 'create-media',
														dropdown: {
															item: {
																text: 'Связать',
																action: () =>
																	NiceModal.show(CreateManyMediaFileModal, {
																		ids: Array.from(selectedItems).map(
																			(selected) => selected.id,
																		),
																		projectId:
																			folder.projectMediaFilesId as number,
																		onSuccess: () =>
																			setSelectedItems(new Set()),
																	}),
															},
														},
														button: {
															props: {
																children: 'Связать',
																onClick: () =>
																	NiceModal.show(CreateManyMediaFileModal, {
																		ids: Array.from(selectedItems).map(
																			(selected) => selected.id,
																		),
																		projectId:
																			folder.projectMediaFilesId as number,
																		onSuccess: () =>
																			setSelectedItems(new Set()),
																	}),
															},
														},
													},
												]
											: []),
									]}
								/>
							</div>
						</Show>
					</ScrollArea>
				</ContextMenuTrigger>

				<Show when={folder?.canCreateFiles || !folder?.isSystem}>
					<ContextMenuContent>
						<Can I="create" a="File">
							<Show when={folder?.canCreateFiles}>
								<ContextMenuItem onClick={() => open()}>
									Загрузить файл
								</ContextMenuItem>
							</Show>
						</Can>
						<Can I="create" a="Folder">
							<Show when={!folder?.isSystem}>
								<ContextMenuItem
									onClick={() =>
										NiceModal.show(NewFolderModal, { parentId: folderId })
									}
								>
									Новая папка
								</ContextMenuItem>
							</Show>
						</Can>
					</ContextMenuContent>
				</Show>
			</ContextMenu>

			<UploadManagerModal
				// allowedFileTypes={allowedFileTypes}
				isOpen={isOpen}
				onClose={close}
				options={{ accept: folder?.accept, multiply: true }}
				onSuccess={(objects) =>
					createFiles({
						data: objects.map((object, i) => ({
							title: object.originalFilename,
							order: i + 1,
							// type: mimeTypeToFileType(object.mimeType),
							folderId: folderId ?? undefined,
							objectId: object.id,
						})),
					})
				}
			/>
			{!isMobile && (
				<Selecto
					container={containerRef.current}
					rootContainer={document.body}
					selectableTargets={['.storage-item']}
					hitRate={0}
					selectByClick={true}
					selectFromInside={true}
					onSelectEnd={(e) => {
						const selectedSet = new Set<StorageSelectedItem>();

						if (e.inputEvent?.target.closest('.action-panel')) {
							return;
						}

						for (const el of e.selected) {
							const id = el.getAttribute('data-id');
							const type = el.getAttribute('data-type');
							if (id && type) {
								const file = items?.find(
									(item) => item.id === Number(id) && item.type === type,
								);
								if (file) {
									selectedSet.add(file);
								}
							}
						}

						setSelectedItems(selectedSet);
					}}
				/>
			)}
		</StorageItemsCollectionWrapper>
	);
}
