import { type FormEvent, type PropsWithChildren, useCallback } from 'react';

import type { StorageObjectEntity } from '@manage-easy/sdk/types';

import { useUploadManagerUploaderContext } from '@/components/(storage)/upload-modal/contexts/file-uploader-context';
import { useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function UploadModalForm({
	children,
	onClose,
	onSuccess,
}: PropsWithChildren<{
	onClose: () => void;
	onSuccess: (objects: StorageObjectEntity[]) => void;
}>) {
	const isMobile = useMobile();
	const { startUpload } = useUploadManagerUploaderContext();
	const { loadingState, objects } = useUploadManagerUploaderContext();

	const onSubmit = useCallback(
		(e: FormEvent) => {
			e.preventDefault();
			e.stopPropagation();
			if (loadingState === 'idle') {
				startUpload();
			} else if (loadingState === 'done') {
				onSuccess(objects);
				onClose();
			}
		},
		[loadingState, objects, onClose, onSuccess, startUpload],
	);

	return (
		<form
			onSubmit={onSubmit}
			onReset={onClose}
			// g-upload-dialog_has-scroll
			className={cn(
				'g-upload-dialog g-upload-dialog_has-close max-md:w-[90vw] max-md:overflow-x-hidden',
				{
					'g-upload-dialog_size_m': !isMobile,
				},
			)}
		>
			{children}
		</form>
	);
}
