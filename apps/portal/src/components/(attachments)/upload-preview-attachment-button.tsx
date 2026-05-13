import { Paperclip, Plus } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useDisclosure } from '@mantine/hooks';
import { nanoid } from 'nanoid';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';

import type { PreviewAttachment } from './attachment-preview-card';

export function UploadPreviewAttachmentButton({
	vertical,
	hideText,
	onUpload,
}: {
	vertical?: boolean;
	hideText?: boolean;
	onUpload: (attachments: PreviewAttachment[]) => void;
}) {
	const [isOpen, { open, close }] = useDisclosure();

	return (
		<>
			{vertical ? (
				<Button
					size="l"
					className="h-full! border-dashed! border-[#00000026]! flex items-center justify-between"
					onClick={open}
				>
					<Icon data={Plus} />
				</Button>
			) : (
				<Button size="m" onClick={open}>
					<Icon data={Paperclip} />
					{!hideText && 'Прикрепить файлы'}
				</Button>
			)}

			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				onSuccess={(objects) =>
					onUpload(
						objects.map((object) => ({
							id: nanoid(),
							hash: object.hash,
							title: object.originalFilename,
							extension: object.extension,
							objectId: object.id,
							size: Number(object.size),
							mimeType: object.mimeType,
							thumbnail: object.hasThumbnail
								? `thumbnails/${object.id}`
								: undefined,
						})),
					)
				}
				options={{
					multiply: true,
				}}
			/>
		</>
	);
}
