import { useState } from 'react';

import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';
import { ArrowLeft, Folder, File as GravityFile } from '@gravity-ui/icons';
import { Button, Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { Breadcrumbs } from '@gravity-ui/uikit';
import { useGetFolder } from '@manage-easy/sdk/hooks/folders';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';
import { FileEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';

export function UploadModalByStorageView() {
	const { onAddUploadedFile } = useUploadManagerFilesContext();
	const { onReturnToBaseView } = useUploadManagerViewContext();
	const [selectedFiles, setSelectedFiles] = useState<FileEntity[]>([]);
	const [_, setPrevFolderId] = useState<number | null>(null);
	const [folderId, setFolderId] = useState<number | null>(null);

	const { data: folder } = useGetFolder(folderId ?? 0, {
		query: {
			placeholderData: (prev) => prev,
			select: (data) => ({
				id: data.id,
				title: data.title,
				parentId: data.parentId,
				isSystem: data.isSystem,
				projectMediaFilesId: data.projectMediaFilesId,
			}),
		},
	});
	const { data: storageItems } = useGetStorageItems(
		{
			folderId: folderId ?? 0,
		},
		{
			query: {
				placeholderData: (prev) => prev,
			},
		},
	);

	const handleStorageUpload = () => {
		for (const selectedFile of selectedFiles) {
			onAddUploadedFile(selectedFile.object);
			onReturnToBaseView();
		}
	};
	const toggleFileSelection = (file: FileEntity) => {
		setSelectedFiles((prevSelectedFiles) =>
			prevSelectedFiles.includes(file)
				? prevSelectedFiles.filter((f) => f !== file)
				: [...prevSelectedFiles, file],
		);
	};

	return (
		<>
			<div className="g-upload-dialog-body">
				<div className="relative size-full overflow-hidden rounded-[8px] bg-white">
					{folder &&
					folder.parentId !== undefined &&
					folder.parentId !== null &&
					folder.title !== 'Диск' ? (
						<div className="flex items-center gap-4">
							<Tooltip content="Перейти на уровень выше" openDelay={0}>
								<Button onClick={() => setFolderId(folder.parentId)}>
									<Icon data={ArrowLeft} />
								</Button>
							</Tooltip>
							<Text variant="subheader-2">{folder?.title}</Text>
						</div>
					) : (
						<Text variant="subheader-2" className="mb-[12px]">
							{folder?.title}
						</Text>
					)}
					<ScrollArea className="h-full pt-[12px]">
						<div className="flex max-h-[600px] min-h-[400px] w-full flex-col gap-[12px]">
							{storageItems?.items && storageItems.items.length > 0 ? (
								storageItems.items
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
										return item.type === 'folder' ? (
											<Button
												key={`folder-${item.id}`}
												onClick={() => {
													setPrevFolderId(folderId);
													setFolderId(item.id);
												}}
												size="l"
												view="outlined"
												className="flex justify-start!"
											>
												<Icon data={Folder} />
												{item.title}
											</Button>
										) : (
											<Button
												key={`file-${item.id}`}
												onClick={() =>
													toggleFileSelection(item as unknown as FileEntity)
												}
												selected={selectedFiles.includes(
													item as unknown as FileEntity,
												)}
												size="l"
												view="outlined"
												className="flex justify-start!"
											>
												<Icon data={GravityFile} />
												{item.title}
											</Button>
										);
									})
							) : (
								<div>В этой папке ничего нет</div>
							)}
						</div>
					</ScrollArea>
					<div className="max-w-[80%]">
						<Breadcrumbs showRoot onAction={(e) => setFolderId(Number(e))}>
							{(storageItems?.breadcrumbs ?? []).map((e) => (
								<Breadcrumbs.Item key={`${e.folderId}`}>
									{e.title}
								</Breadcrumbs.Item>
							))}
						</Breadcrumbs>
					</div>
				</div>
			</div>
			<div className="g-upload-dialog-divider" />
			<div className="g-upload-dialog-footer">
				<div className="g-upload-dialog-footer__children" />
				<div className="g-upload-dialog-footer__bts-wrapper">
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer_action_cancel" />
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer__button_action_apply">
						<Button
							type="button"
							view="action"
							size="l"
							width="max"
							className="g-upload-dialog-footer__button-apply"
							disabled={selectedFiles.length === 0}
							onClick={() => handleStorageUpload()}
						>
							Загрузить файл с диска
						</Button>
					</div>
				</div>
			</div>
		</>
	);
}
