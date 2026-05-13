import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { errorToast, successToast } from '@/lib/toaster';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
	useCreateFile,
	useCreateFileVersion,
} from '@manage-easy/sdk/hooks/files';
import {
	getProjectQueryKey,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { BaseConfirmDialog } from './_base/base-confirm-dialog';

export const UploadDialog = NiceModal.create<{
	folderId: number;
	contractScanId: number;
	scanId?: number;
}>(({ folderId, contractScanId, scanId }) => {
	const modal = useModal();
	const queryClient = useQueryClient();
	const [isOpen, { open, close }] = useDisclosure();
	const { mutateAsync: createFile } = useCreateFile({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectQueryKey(contractScanId),
				});
				close();
				successToast('files-create-success', 'Файлы загружены успешно');
			},
			onError: () => {
				errorToast('files-create-error', 'Не удалось загрузить файлы');
			},
		},
	});
	const { mutateAsync: createFileVersion } = useCreateFileVersion({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectQueryKey(contractScanId),
				});
				close();
				successToast('files-create-success', 'Файлы загружены успешно');
			},
			onError: () => {
				errorToast('files-create-error', 'Не удалось загрузить файлы');
			},
		},
	});
	const { mutateAsync: updateProject } = useUpdateProject();
	return (
		<>
			<BaseConfirmDialog
				message="Вы действительно хотите загрузить скан.Вы больше не сможете изменять данные договора?"
				onSuccess={() => {
					open();
					modal.hide();
				}}
			/>
			<UploadManagerModal
				// allowedFileTypes={allowedFileTypes}
				isOpen={isOpen}
				onClose={close}
				options={{ multiply: false, maxFiles: 1 }}
				onSuccess={async (objects) => {
					const object = objects[0];
					if (!scanId) {
						await createFile({
							data: {
								title: object.originalFilename,
								// type: mimeTypeToFileType(object.mimeType),
								folderId: folderId ?? undefined,
								objectId: object.id,
								contractScanId,
							},
						});
						return updateProject({
							id: contractScanId,
							data: { isContractSigned: true },
						});
					}
					return createFileVersion({
						id: scanId,
						data: {
							title: object.originalFilename,
							objectId: object.id,
						},
					});
				}}
			/>
		</>
	);
});
