import { PencilToLine, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { formatFileSize } from '@manage-easy/utils';

import { RenameAttachmentPreviewDialog } from '@/app-configuration/modals/rename-attachment-preview';
import { FileCard } from '@/components/(storage)/file-card';
import { FileType, mimeTypeToFileType } from '@/lib/file-type';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import NiceModal from '@ebay/nice-modal-react';

export type PreviewAttachment = {
	id: string;
	objectId: string;
	thumbnail: string | null | undefined;
	hash: string;
	title: string;
	extension: string;
	size: number;
	mimeType: string;
};

export function AttachmentPreviewCard({
	attachment,
	classNames,
	onDelete,
	onRename,
	small,
}: {
	attachment: PreviewAttachment;
	classNames?: string;
	onDelete: () => void;
	onRename: (newTitle: string) => void;
	small?: boolean;
}) {
	return (
		<FileCard
			description={formatFileSize(attachment.size, true, 2)}
			type={
				attachment.mimeType
					? mimeTypeToFileType(attachment.mimeType)
					: FileType.Unknown
			}
			className={cn('col-span-2', classNames)}
			title={attachment.title}
			src={
				attachment.thumbnail
					? getStorageObjectViewUrl(attachment.thumbnail)
					: undefined
			}
			actions={[
				{
					iconStart: <Icon className="mr-1.5" data={PencilToLine} size={16} />,
					action: () =>
						NiceModal.show(RenameAttachmentPreviewDialog, {
							title: attachment.title,
							onConfirm: (newTitle: string) => onRename(newTitle),
						}),
					text: 'Переименовать',
				},
				{
					text: 'Удалить',
					action: onDelete,
					theme: 'danger',
					iconStart: <Icon className="mr-1.5" data={TrashBin} size={16} />,
				},
			]}
			size={small ? 's' : undefined}
		/>
	);
}
