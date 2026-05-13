'use client';

import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { errorToast, successToast } from '@/lib/toaster';
import { ButtonSize } from '@gravity-ui/uikit';
import {
	getProjectMediaQueryKey,
	useCreateProjectMedia,
} from '@manage-easy/sdk/hooks/projectMedia';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { PathMediableEntity } from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';

export function UploadProjectMediaButton({
	folderId,
	projectId,
	size,
	onSuccess,
	options,
	entityId,
	entityType,
}: {
	entityId: number;
	entityType: PathMediableEntity;
	folderId?: number;
	projectId?: number;
	onSuccess?: () => void;
	size?: ButtonSize;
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
}) {
	// const [folderId] = useQueryState(
	//   'folderId',
	//   typeof initialFolderId !== 'undefined'
	//     ? parseAsInteger.withDefault(initialFolderId)
	//     : parseAsInteger
	// );
	const queryClient = useQueryClient();
	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: createFile, isPending } = useCreateProjectMedia({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectMediaQueryKey(),
				});
				await queryClient.invalidateQueries({
					queryKey: getProjectMediaQueryKey({ entityId, entityType }),
				});
				if (projectId) {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				}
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
			<CreateButton loading={isPending} onClick={open} size={size}>
				Загрузить файл
			</CreateButton>
			{/* TODO */}
			<UploadManagerModal
				// allowedFileTypes={allowedFileTypes}
				isOpen={isOpen}
				onClose={close}
				options={options}
				onSuccess={(objects) => {
					const object = objects[0];
					createFile({
						data: {
							title: object.originalFilename,
							// type: mimeTypeToFileType(object.mimeType),
							folderId: folderId ?? undefined,
							objectId: object.id,
						},
						entityId,
						entityType,
					});
				}}
			/>
		</Can>
	);
}
