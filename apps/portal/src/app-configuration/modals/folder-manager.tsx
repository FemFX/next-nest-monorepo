import { useState } from 'react';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { File, Folder } from '@gravity-ui/icons';
import { Button, Icon, Modal, Text } from '@gravity-ui/uikit';
import { Breadcrumbs } from '@gravity-ui/uikit';
import { useCopyFile, useUpdateFile } from '@manage-easy/sdk/hooks/files';
import { useCopyFolder, useUpdateFolder } from '@manage-easy/sdk/hooks/folders';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';
import type { StorageItemEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';

const NewFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-folder').then(
		(e) => e.NewFolderModal,
	),
);

export const FolderModal = NiceModal.create<{
	moveItem: {
		id: number;
		title: string;
		type: 'folder' | 'file';
		itemType: 'folder' | 'file';
	};
	actionType: 'move' | 'copy';
	item: {
		id: number;
		title: string;
		type: 'folder' | 'file';
		itemType: 'folder' | 'file';
	};
	currentFolderId: number | null;
}>(({ currentFolderId, moveItem, item, actionType }) => {
	const { mutateAsync: copyFile } = useCopyFile();
	const { mutateAsync: copyFolder } = useCopyFolder();
	const { mutateAsync: updateFolderDestination } = useUpdateFolder();
	const { mutateAsync: updateFileDestination } = useUpdateFile();
	const [folderId, setFolderId] = useState<number | null>(null);
	const [_, setPrevFolderId] = useState<number | null>(null);
	const { data: folder } = useGetStorageItems({
		folderId: folderId ?? 0,
	});

	const storageItems: StorageItemEntity[] =
		folder?.items.filter((folder) => {
			if (folder.type === moveItem?.type) {
				return moveItem?.id !== folder.id;
			}

			return true;
		}) || [];
	const modal = useModal();

	return (
		<Modal
			open={modal.visible}
			onClose={async () => {
				await modal.hide();
				setFolderId(null);
			}}
		>
			<div className="size-full relative w-[300px] overflow-hidden rounded-[8px] bg-white sm:w-[500px] md:w-[700px] xl:w-[1200px]">
				<div className="max-w-[80%] p-[24px] pb-0">
					<Breadcrumbs showRoot onAction={(e) => setFolderId(Number(e))}>
						{(folder?.breadcrumbs ?? []).map((e) => (
							<Breadcrumbs.Item key={`${e.folderId}`}>
								{e.title}
							</Breadcrumbs.Item>
						))}
					</Breadcrumbs>
				</div>
				<ScrollArea className="h-full">
					<div className="flex max-h-[600px] min-h-[400px] w-full flex-col gap-[12px] overflow-x-auto p-[24px]">
						{storageItems?.length > 0 ? (
							storageItems
								.sort((a, b) => {
									if (a.type === 'folder' && b.type === 'file') {
										return -1;
									}
									if (a.type === 'file' && b.type === 'folder') {
										return 1;
									}
									return a.order - b.order;
								})
								.map((item) => {
									const isDisabled =
										item.type === 'folder' &&
										((!item.canCreateFiles && moveItem?.type === 'file') ||
											(!item.canCreateFolders && moveItem?.type === 'folder') ||
											item.isSystem);
									return item.type === 'folder' ? (
										// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
										<div
											onClick={
												isDisabled
													? () => {}
													: () => {
															setPrevFolderId(folderId);
															setFolderId(item.id);
														}
											}
											key={`folder-${item.id}`}
										>
											{!isDisabled ? (
												<Button className="flex items-center gap-2 p-1.5">
													<Icon data={Folder} size={24} />
													<Text as="h4" variant="body-3">
														{item.title}
													</Text>
												</Button>
											) : (
												<DisabledItem title={item.title} type="folder" />
											)}
										</div>
									) : (
										<DisabledItem
											key={`file-${item.id}`}
											title={item.title}
											type="file"
										/>
									);
								})
						) : (
							<div>В этой папке ничего нет</div>
						)}
					</div>
				</ScrollArea>
				<div className="flex justify-between">
					<Button
						onClick={() =>
							NiceModal.show(NewFolderModal, {
								parentId: folderId ?? undefined,
							})
						}
						size="l"
						className="m-3"
					>
						Новая папка
					</Button>
					<div className="flex">
						<Button
							onClick={async () => {
								await modal.hide();
								setFolderId(null);
							}}
							size="l"
							className="my-3"
						>
							Отмена
						</Button>
						<Button
							size="l"
							view="action"
							disabled={actionType === 'move' && currentFolderId === folderId}
							className="m-3"
							onClick={async () => {
								if (item.type === 'folder' && moveItem?.id) {
									if (actionType === 'move') {
										await updateFolderDestination({
											id: moveItem?.id,
											data: {
												parentId: folderId ?? 0,
											},
										});
									} else {
										await copyFolder({
											id: item.id,
											data: {
												destinationId: folderId ?? 0,
												title: item.title,
												description: '',
											},
										});
									}
								}
								if (item.type === 'file' && moveItem?.id) {
									if (actionType === 'move') {
										await updateFileDestination({
											id: moveItem?.id,
											data: {
												folderId: folderId ?? 0,
											},
										});
									} else {
										await copyFile({
											id: item.id,
											data: {
												destinationId: folderId ?? 0,
												title: item.title,
												description: '',
											},
										});
									}
								}
								await modal.hide();
								setFolderId(null);
								setPrevFolderId(null);
							}}
						>
							Сохранить
						</Button>
					</div>
				</div>
			</div>
		</Modal>
	);
});

function DisabledItem({
	title,
	type,
}: {
	type: 'folder' | 'file';
	title: string;
}) {
	return (
		<div className="flex items-center gap-2 p-1.5 opacity-50">
			<Icon data={type === 'folder' ? Folder : File} size={24} />
			<Text as="h4" variant="body-3">
				{title}
			</Text>
		</div>
	);
}
