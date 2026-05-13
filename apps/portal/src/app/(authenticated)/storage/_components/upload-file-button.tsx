'use client';

import { useCreateFiles } from '@manage-easy/sdk/hooks/files';
import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { errorToast, successToast } from '@/lib/toaster';
import NiceModal from '@ebay/nice-modal-react';
import { UploadMediaFilesDialog } from './upload-media-files';

export function UploadFileButton({
	folderId,
	onSuccess,
	options,
	tags,
	projectMediaFilesId,
}: {
	folderId?: number;
	onSuccess?: () => void;
	tags?: string[];
	options?: {
		// Set accepted file types. Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
		accept?: Record<string, string[]>;
		// Allow drag 'n' drop (or selection from the file dialog) of multiple files
		multiply?: boolean;
		// Maximum accepted number of files The default value is 0 which means there is no limitation to how many files are accepted.
		maxFiles?: number;
		// Maximum file size (in bytes)
		maxSize?: number;
	};
	projectMediaFilesId?: number | null;
}) {
	// const [folderId] = useQueryState(
	//   'folderId',
	//   typeof initialFolderId !== 'undefined'
	//     ? parseAsInteger.withDefault(initialFolderId)
	//     : parseAsInteger
	// );

	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: createFiles, isPending } = useCreateFiles({
		mutation: {
			onSuccess: async () => {
				onSuccess?.();
				successToast('files-create-success', 'Файлы загружены успешно');
			},
			onError: () => {
				errorToast('files-create-error', 'Не удалось загрузить файлы');
			},
		},
	});

	return (
		<Can I="create" a="File">
			<CreateButton loading={isPending} onClick={open}>
				Загрузить файл
			</CreateButton>
			{/* TODO */}
			<UploadManagerModal
				// allowedFileTypes={allowedFileTypes}
				isOpen={isOpen}
				onClose={close}
				options={options}
				onSuccess={(objects) => {
					if (projectMediaFilesId) {
						return NiceModal.show(UploadMediaFilesDialog, {
							objects,
							projectId: projectMediaFilesId,
							folderId: folderId ?? undefined,
							onSuccess,
						});
					}
					return createFiles({
						data: objects.map((object, i) => ({
							title: object.originalFilename,
							order: i + 1,
							// type: mimeTypeToFileType(object.mimeType),
							folderId: folderId ?? undefined,
							objectId: object.id,
							tags,
						})),
					});
				}}
			/>
		</Can>
	);
}
