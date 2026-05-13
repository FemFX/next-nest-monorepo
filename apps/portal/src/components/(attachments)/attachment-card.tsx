import NiceModal from '@ebay/nice-modal-react';
import { ArrowDownToLine, PencilToLine, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import type {
	AttachmentEntity,
	CommentableEntity,
} from '@manage-easy/sdk/types';
import { formatFileSize } from '@manage-easy/utils';

import { FileCard } from '@/components/(storage)/file-card';
import { FileType, mimeTypeToFileType } from '@/lib/file-type';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';

const DeleteAttachmentDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-attachment').then(
		(e) => e.DeleteAttachmentDialog,
	),
);
const UpdateAttachmentTitle = dynamicComponent(() =>
	import('@/app-configuration/modals/update-attachment-title').then(
		(e) => e.UpdateAttachmentTitle,
	),
);

export function AttachmentCard({
	attachment,
	classNames,
	entityId,
	entityType,
	small,
}: {
	attachment: AttachmentEntity;
	classNames?: string;
	entityId?: number;
	entityType?: CommentableEntity;
	small?: boolean;
}) {
	return (
		<FileCard
			description={formatFileSize(BigInt(attachment.object.size), true, 2)}
			type={
				attachment.object.mimeType
					? mimeTypeToFileType(attachment.object.mimeType)
					: FileType.Unknown
			}
			className={cn('col-span-2', classNames)}
			title={attachment.title}
			src={
				attachment.object.hasThumbnail
					? getStorageObjectViewUrl(`thumbnails/${attachment.object.id}`)
					: undefined
			}
			actions={[
				{
					iconStart: (
						<Icon className="mr-1.5" data={ArrowDownToLine} size={16} />
					),
					action: () => {
						void saveFile(
							getStorageObjectViewUrl(attachment.object.id),
							attachment.title,
						);
					},
					text: 'Скачать',
				},
				{
					iconStart: <Icon className="mr-1.5" data={PencilToLine} size={16} />,
					action: () =>
						NiceModal.show(UpdateAttachmentTitle, {
							attachmentId: attachment.id,
							title: attachment.title,
						}),
					text: 'Переименовать',
				},
				{
					text: 'Удалить',
					action: () =>
						NiceModal.show(DeleteAttachmentDialog, {
							attachmentId: attachment.id,
							entityId,
							entityType,
						}),
					theme: 'danger',
					iconStart: <Icon className="mr-1.5" data={TrashBin} size={16} />,
				},
			]}
			size={small ? 's' : 'm'}
			createdAt={attachment.createdAt}
		/>
	);
}
