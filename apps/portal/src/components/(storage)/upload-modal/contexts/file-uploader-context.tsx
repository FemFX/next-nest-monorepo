'use client';
import {
	type ReactNode,
	createContext,
	use,
	useCallback,
	useMemo,
	useState,
} from 'react';

import client from '@manage-easy/sdk/client';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';

import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { env } from '@/lib/env';

interface UploadManagerUploaderContextType {
	loadingState: 'idle' | 'uploading' | 'done';
	startUpload: () => void;
	objects: StorageObjectEntity[];
}

const UploadManagerUploaderContext = createContext<
	UploadManagerUploaderContextType | undefined
>(undefined);

export const UploadManagerUploaderProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [loadingState, setLoadingState] = useState<
		'idle' | 'uploading' | 'done'
	>('idle');

	const {
		uploadedFiles,
		onSuccessFileUpload,
		onUpdateUploadStatus,
		onUpdateUploadProgress,
	} = useUploadManagerFilesContext();

	const startUpload = useCallback(async () => {
		if (loadingState === 'idle') {
			setLoadingState('uploading');

			await Promise.all(
				uploadedFiles.map(async (file) => {
					if (file.uploadStatus === 'idle') {
						onUpdateUploadStatus(file.uid, 'uploading');
						const formData = new FormData();
						formData.append('file', file.file);
						formData.append('uid', file.uid);

						await client<StorageObjectEntity>({
							method: 'post',
							url: '/api/storage/upload',
							baseURL: env.NEXT_PUBLIC_API_URL,
							headers: {
								'Content-Type': 'multipart/form-data',
							},
							timeout: 60 * 1000,
							data: formData,
							onUploadProgress: (event) => {
								const progress = event.total
									? Math.round((event.loaded * 100) / event.total)
									: 0;
								onUpdateUploadProgress(file.uid, progress);
							},
						})
							.then(({ data }) => {
								onSuccessFileUpload(file.uid, data);
							})
							.catch(() => {
								onUpdateUploadStatus(file.uid, 'error');
							});
					}
				}),
			);

			setLoadingState('done');
		}
	}, [
		loadingState,
		onSuccessFileUpload,
		onUpdateUploadProgress,
		onUpdateUploadStatus,
		uploadedFiles,
	]);

	const objects = useMemo(
		() =>
			uploadedFiles.map((file) => file.object).filter((e) => e !== undefined),
		[uploadedFiles],
	);

	const contextValue = useMemo(
		() => ({
			loadingState,
			startUpload,
			objects,
		}),
		[loadingState, objects, startUpload],
	);

	return (
		<UploadManagerUploaderContext value={contextValue}>
			{children}
		</UploadManagerUploaderContext>
	);
};

export const useUploadManagerUploaderContext =
	(): UploadManagerUploaderContextType => {
		const context = use(UploadManagerUploaderContext);
		if (!context) {
			throw new Error(
				'useUploadManagerUploaderContext must be used within a UploadManagerUploaderContext',
			);
		}
		return context;
	};
