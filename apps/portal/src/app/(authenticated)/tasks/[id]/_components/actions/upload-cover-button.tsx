'use client';

import { Paperclip, Plus } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useUpdateTask } from '@manage-easy/sdk/hooks/tasks';
import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';

export function UploadCoverButton({
	taskId,
	vertical,
}: {
	taskId: number;
	vertical?: boolean;
}) {
	const [isOpen, { open, close }] = useDisclosure();
	const { mutateAsync: updateTask, isPending } = useUpdateTask();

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
					Загрузить обложку
				</Button>
			)}

			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				options={{
					multiply: false,
					accept: {
						'image/*': [],
					},
				}}
				onSuccess={async (objects) => {
					await updateTask({
						id: taskId,
						data: {
							coverId: objects[0].id,
						},
					});
				}}
			/>
		</>
	);
}
