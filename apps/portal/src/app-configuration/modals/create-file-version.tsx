import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { errorToast, successToast } from '@/lib/toaster';
import { useCreateFileVersion } from '@manage-easy/sdk/hooks/files';

export const CreateFileVersionDialog = NiceModal.create<{ fileId: number }>(
	({ fileId }) => {
		const modal = useModal();

		const { mutateAsync: createFiles, isPending } = useCreateFileVersion({
			mutation: {
				onSuccess: async () => {
					successToast('files-create-success', 'Файлы загружены успешно');
				},
				onError: () => {
					errorToast('files-create-error', 'Не удалось загрузить файлы');
				},
			},
		});
		return (
			<UploadManagerModal
				// allowedFileTypes={allowedFileTypes}
				isOpen={modal.visible}
				onClose={modal.hide}
				options={{ multiply: false }}
				onSuccess={async (objects) => {
					const { originalFilename, id } = objects[0];
					await createFiles({
						id: fileId,
						data: {
							title: originalFilename,
							objectId: id,
						},
					});
				}}
			/>
		);
	},
);
