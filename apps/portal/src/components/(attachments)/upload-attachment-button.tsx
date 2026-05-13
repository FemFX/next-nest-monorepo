'use client';

import { Paperclip, Plus } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useCreateAttachments } from '@manage-easy/sdk/hooks/attachments';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { useQueryClient } from '@tanstack/react-query';

export function UploadAttachmentButton({
	entity,
	entityId,
	vertical,
	onSuccess,
}: {
	entityId: number;
	entity: AttachmentableEntity;
	vertical?: boolean;
	onSuccess?: () => void;
}) {
	const queryClient = useQueryClient();
	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: createAttachments, isPending } = useCreateAttachments({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
			},
		},
	});

	return (
		<>
			{vertical ? (
				<Button
					size="l"
					className="flex h-full! items-center justify-between border-dashed! border-[#00000026]!"
					loading={isPending}
					onClick={open}
				>
					<Icon data={Plus} />
				</Button>
			) : (
				<Button
					view="flat-secondary"
					size="m"
					loading={isPending}
					onClick={open}
				>
					<Icon data={Paperclip} />
					Прикрепить файлы
				</Button>
			)}

			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				onSuccess={async (objects) => {
					await createAttachments({
						data: {
							entityType: entity,
							entityId: entityId,
							data: objects.map((object, i) => ({
								entityType: entity,
								entityId: entityId,
								objectId: object.id,
								title: object.originalFilename,
								order: i + 1,
							})),
						},
					});
				}}
				options={{
					multiply: true,
				}}
			/>
		</>
	);
}
