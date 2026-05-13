import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { File, Folder } from '@gravity-ui/icons';
import { Button, Icon, Modal, Text } from '@gravity-ui/uikit';
import { Breadcrumbs } from '@gravity-ui/uikit';
import { useUpdateFiles } from '@manage-easy/sdk/hooks/files';
import { useUpdateFolders } from '@manage-easy/sdk/hooks/folders';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';
import type { StorageItemEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { useState } from 'react';

const NewFolderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-folder').then(
		(e) => e.NewFolderModal,
	),
);

export const FoldersModal = NiceModal.create<{
	selectedItems: Array<{
		id: number;
		title: string;
		type: 'folder' | 'file';
	}>;
	currentFolderId: number | null;
}>(({ currentFolderId, selectedItems }) => {
	const { mutateAsync: updateManyFiles } = useUpdateFiles();
	const { mutateAsync: updateManyFolders } = useUpdateFolders();
	const [folderId, setFolderId] = useState<number | null>(null);
	const [_, setPrevFolderId] = useState<number | null>(null);
	const { data: folder } = useGetStorageItems({
		folderId: folderId ?? 0,
	});

	const selectedIds = (selectedItems ?? []).map((item) => item.id);
	const storageItems: StorageItemEntity[] =
		folder?.items.filter((item) => !selectedIds.includes(item.id)) || [];

	const modal = useModal();

	const handleMove = async () => {
		const foldersToMove = selectedItems.filter(
			(item) => item.type === 'folder',
		);
		const filesToMove = selectedItems.filter((item) => item.type === 'file');

		if (foldersToMove.length > 0) {
			await updateManyFolders({
				data: {
					ids: foldersToMove.map((item) => item.id),
					data: { parentId: folderId ?? 0 },
				},
			});
		}

		if (filesToMove.length > 0) {
			await updateManyFiles({
				data: {
					ids: filesToMove.map((item) => item.id),
					data: { folderId: folderId ?? 0 },
				},
			});
		}

		await modal.hide();
		setFolderId(null);
		setPrevFolderId(null);
	};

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
					<div className="flex max-h-[600px] min-h-[400px] w-full flex-col gap-[12px] p-[24px]">
						{storageItems?.length > 0 ? (
							storageItems
								.sort((a, b) => {
									if (a.type === 'folder' && b.type === 'file') return -1;
									if (a.type === 'file' && b.type === 'folder') return 1;
									return a.order - b.order;
								})
								.map((item) => {
									const isDisabled =
										item.type === 'folder' &&
										((!item.canCreateFiles &&
											selectedItems.some((i) => i.type === 'file')) ||
											(!item.canCreateFolders &&
												selectedItems.some((i) => i.type === 'folder')) ||
											item.isSystem);

									return item.type === 'folder' ? (
										// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
										<div
											onClick={
												isDisabled
													? undefined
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
							disabled={currentFolderId === folderId}
							className="m-3"
							onClick={handleMove}
						>
							Переместить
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
