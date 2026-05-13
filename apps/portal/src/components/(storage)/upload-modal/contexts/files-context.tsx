'use client';
import {
	type ReactNode,
	createContext,
	use,
	useCallback,
	useMemo,
	useState,
} from 'react';

import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import { formatFileSize } from '@manage-easy/utils';

import type { LocalFile } from '@/components/(storage)/upload-modal/types';
import {
	generateLocalFileUid,
	shortenFilename,
	toStorageObjectFileExtended,
} from '@/components/(storage)/upload-modal/utils';
import { nanoid } from 'nanoid';

interface UploadManagerFilesContextType {
	uploadedFiles: LocalFile[];
	onFileDelete: (uid: string) => void;
	onSuccessFileUpload: (uid: string, object: StorageObjectEntity) => void;
	onAddUploadedFile: (object: StorageObjectEntity) => void;
	onUpdateUploadProgress: (uid: string, progress: number) => void;
	onUpdateUploadStatus: (
		uid: string,
		status: 'idle' | 'uploading' | 'success' | 'error',
	) => void;
	onFilesUpload: (files: File[]) => void;
	onFileUpload: (file: File) => void;
}

const UploadManagerFilesContext = createContext<
	UploadManagerFilesContextType | undefined
>(undefined);

export const UploadManagerFilesProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [uploadedFiles, setUploadedFiles] = useState<LocalFile[]>([]);

	const onFilesUpload = useCallback(async (files: File[]) => {
		const newFiles = await Promise.all(
			files.map(async (file) => ({
				file,
				uploadStatus: 'idle' as const,
				uploadProgress: 0,
				uid: generateLocalFileUid(file),
			})),
		);
		setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
	}, []);

	const onFileUpload = useCallback(async (file: File) => {
		setUploadedFiles((prevFiles) => [
			...prevFiles,
			{
				file,
				uploadStatus: 'idle',
				uploadProgress: 0,
				uid: generateLocalFileUid(file),
			},
		]);
	}, []);

	const onFileDelete = useCallback((uid: string) => {
		setUploadedFiles((prevFiles) =>
			prevFiles.filter(({ uid: fileUid }) => fileUid !== uid),
		);
	}, []);

	const onUpdateUploadStatus = useCallback(
		(uid: string, status: 'idle' | 'uploading' | 'success' | 'error') => {
			setUploadedFiles((prevFiles) =>
				prevFiles.map((file) =>
					file.uid === uid ? { ...file, uploadStatus: status } : file,
				),
			);
		},
		[],
	);

	const onUpdateUploadProgress = useCallback(
		(uid: string, progress: number) => {
			setUploadedFiles((prevFiles) =>
				prevFiles.map((file) =>
					file.uid === uid ? { ...file, uploadProgress: progress } : file,
				),
			);
		},
		[],
	);

	const onSuccessFileUpload = useCallback(
		(uid: string, object: StorageObjectEntity) => {
			setUploadedFiles((prevFiles) =>
				prevFiles.map((file) =>
					file.uid === uid
						? {
								...file,
								uploadStatus: 'success',
								uploadProgress: 100,
								object,
							}
						: file,
				),
			);
		},
		[],
	);
	const onAddUploadedFile = useCallback((object: StorageObjectEntity) => {
		const file = toStorageObjectFileExtended(object);

		setUploadedFiles((prev) => [
			...prev,
			{
				uid: nanoid(),
				uploadStatus: 'success',
				uploadProgress: 100,
				object,
				file,
			},
		]);
	}, []);

	const contextValue = useMemo(
		() => ({
			uploadedFiles,
			onFileDelete,
			onSuccessFileUpload,
			onUpdateUploadProgress,
			onUpdateUploadStatus,
			onFilesUpload,
			onFileUpload,
			onAddUploadedFile,
		}),
		[
			onFileDelete,
			onSuccessFileUpload,
			onUpdateUploadProgress,
			onUpdateUploadStatus,
			uploadedFiles,
			onFilesUpload,
			onFileUpload,
			onAddUploadedFile,
		],
	);

	return (
		<UploadManagerFilesContext value={contextValue}>
			{children}
		</UploadManagerFilesContext>
	);
};
export const useUploadManagerFilesContext =
	(): UploadManagerFilesContextType => {
		const context = use(UploadManagerFilesContext);
		if (!context) {
			throw new Error(
				'useUploadManagerFilesContext must be used within a UploadManagerFilesContext',
			);
		}
		return context;
	};

export const useUploadManagerFileContext = (uid: string, file: File) => {
	const context = use(UploadManagerFilesContext);
	if (!context) {
		throw new Error(
			'useUploadManagerFilesContext must be used within a UploadManagerFilesContext',
		);
	}

	const onDelete = useCallback(() => {
		return context.onFileDelete(uid);
	}, [context, uid]);

	return {
		onDelete,
		previewData:
			// TODO getFileType(file) === 'image' ?
			isImg(file) ? URL.createObjectURL(file) : undefined,
		extension: file.name.split('.').pop(),
		title: file.name,
		size: formatFileSize(file.size),
		shortTitle: shortenFilename(file.name, 20, 16),
	};
};
/**
 * @deprecated TODO
 */
function isImg(file: File) {
	const fileType = file.type;

	const splittedFileType = fileType.split('/')[0];

	if (splittedFileType === 'image') {
		return true;
	}

	return [
		'application/bmp',
		'application/x-bmp',
		'application/x-win-bitmap',
		'application/vnd.msexcel',
	].includes(fileType);
}
