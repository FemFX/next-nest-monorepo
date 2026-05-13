'use client';

import { useGetFolder } from '@manage-easy/sdk/hooks/folders';
import { Show } from '@manage-easy/ui';

import { CreateFolderButton } from '@/app-configuration/create-buttons/create-folder-button';

import { FolderSettingsButton } from './folder-settings-button';
import { UploadFileButton } from './upload-file-button';

export function FolderTools({ folderId }: { folderId: number }) {
	const { data: folder } = useGetFolder(folderId, {
		query: {
			placeholderData: (prev) => prev,
			select: (data) => ({
				canCreateFolders: data.canCreateFolders,
				canCreateFiles: data.canCreateFiles,
				allowedFileTypes: data.allowedFileTypes,
				accept: getAcceptObject(data.allowedFileTypes),
				isSystem: data.isSystem,
				projectMediaFilesId: data.projectMediaFilesId,
			}),
		},
	});

	if (!folder) {
		return null;
	}

	return (
		<>
			<Show when={folder.canCreateFolders}>
				<CreateFolderButton parentId={folderId} />
			</Show>
			<Show when={folder.canCreateFiles}>
				<UploadFileButton
					projectMediaFilesId={folder.projectMediaFilesId}
					folderId={folderId}
					options={{ accept: folder.accept, multiply: true }}
				/>
			</Show>
			<Show when={!folder.isSystem}>
				<FolderSettingsButton folder={folder} folderId={folderId} />
			</Show>
		</>
	);
}

export const getAcceptObject = (allowedFileTypes: string[]) => {
	if (allowedFileTypes.length === 0) {
		return allFiles;
	}
	return allowedFileTypes.find((type) => type === '*') !== undefined
		? allFiles
		: transformToAcceptObject(allowedFileTypes);
};

export function transformToAcceptObject(
	allowedTypes: string[],
): Record<string, string[]> {
	const acceptObject: Record<string, string[]> = {};

	for (const typeString of allowedTypes) {
		const types = typeString.split(',');
		for (const type of types) {
			acceptObject[type.trim()] = [];
		}
	}

	return acceptObject;
}
const allFiles: Record<string, string[]> = {
	'*': [''],
};
