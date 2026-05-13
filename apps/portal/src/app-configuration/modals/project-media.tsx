import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { FileCard } from '@/components/(storage)/file-card';
// import { DeleteFileDialog } from './delete-file';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { mimeTypeToFileType } from '@/lib/file-type';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { Dialog } from '@gravity-ui/uikit';
import { Skeleton } from '@gravity-ui/uikit';
import { useGetProjectMedia } from '@manage-easy/sdk/hooks/projectMedia';
import { PathMediableEntity } from '@manage-easy/sdk/types';
import { For, ScrollArea, Show } from '@manage-easy/ui';
import { UploadProjectMediaButton } from '../buttons/upload-media-button';
import { MediaCollectionWrapper } from '../collection-wrappers/media-collection-wrapper';

export const ProjectMediaDialog = NiceModal.create<{
	entityType: PathMediableEntity;
	entityId: number;
	folderId: number;
	projectId?: number;
	title?: string;
	onSuccess?: () => void;
}>(({ entityId, entityType, folderId, title, onSuccess, projectId }) => {
	const modal = useModal();
	const ability = useAbility();

	const { data, isLoading } = useGetProjectMedia({ entityId, entityType });
	const items = data?.flatMap((item) => item.file);
	if (!items) return null;

	// async function handleDelete(fileId:number) {
	// 	await NiceModal.show(DeleteFileDialog, { fileId });
	// }

	return (
		<Dialog
			size={undefined}
			open={modal.visible}
			onClose={modal.hide}
			hasCloseButton
			className="sm:w-[1200px]! 2xl:w-[1500px]! rounded-[16px]!"
			modalClassName="create-dialog-modal"
		>
			<Dialog.Header caption={title ?? 'Диск'} />
			<Dialog.Body>
				<MediaCollectionWrapper
					entityId={entityId}
					entityType={entityType}
					folderId={folderId}
					isEmpty={items.length === 0}
				>
					<ScrollArea className="size-full">
						<div className="xs:grid-cols-3 grid w-full grid-cols-2 gap-[32px] md:grid-cols-5">
							<Show when={isLoading}>
								<For each={Array.from({ length: 8 })}>
									{(_, index) => (
										<Skeleton key={index} className="h-[175px] w-full" />
									)}
								</For>
							</Show>
							<Show when={!isLoading}>
								<For each={items ?? []}>
									{(item) => (
										<FileCard
											key={item.id}
											shadow
											type={mimeTypeToFileType(item.object?.mimeType ?? '')}
											actions={
												[
													// {
													// 	iconStart: (
													// 		<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
													// 	),
													// 	action: handleDownload,
													// 	text: 'Скачать',
													// },
													// {
													// 	iconStart: (
													// 		<Icon className="mr-1.5" data={PencilToLine} size={16} />
													// 	),
													// 	action: handleRename,
													// 	text: 'Переименовать',
													// 	hidden: item.isSystem,
													// },
													// {
													// 	iconStart: (
													// 		<Icon
													// 			className="mr-1.5"
													// 			data={ClockArrowRotateLeft}
													// 			size={16}
													// 		/>
													// 	),
													// 	action: handleFileHistory,
													// 	text: 'История изменений',
													// },
													// {
													// 	iconStart: (
													// 		<Icon className="mr-1.5" data={FileArrowUp} size={16} />
													// 	),
													// 	action: handleCreateFileVersion,
													// 	text: 'Загрузить версию',
													// },
													// {
													// 	iconStart: (
													// 		<Icon className="mr-1.5" data={TrashBin} size={16} />
													// 	),
													// 	action:() => handleDelete(item.id),
													// 	theme: 'danger' as const,
													// 	hidden: !ability.can('delete', 'File') || item.isSystem,
													// 	text: 'Удалить',
													// },
												]
											}
											description={item.description ?? ''}
											src={
												item.object?.hasThumbnail
													? getStorageObjectViewUrl(
															`thumbnails/${item.object.id}`,
														)
													: undefined
											}
											createdAt={item.createdAt}
											owner={item.owner}
											title={item.title}
										/>
									)}
								</For>
							</Show>
						</div>
					</ScrollArea>
					<div className="flex items-center justify-end gap-4 pb-[10px]">
						{/* {onClose && (
					<Button size="l" onClick={onClose} className="min-w-[128px]">
						Отмена
					</Button>
				)} */}
						<UploadProjectMediaButton
							onSuccess={() => {
								if (onSuccess) {
									onSuccess();
								}
							}}
							projectId={projectId}
							folderId={folderId}
							entityId={entityId}
							entityType={entityType}
						/>
					</div>
				</MediaCollectionWrapper>
			</Dialog.Body>
		</Dialog>
	);
});
