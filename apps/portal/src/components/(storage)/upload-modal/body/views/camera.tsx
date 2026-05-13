import { useCallback } from 'react';

import CameraPhoto, { FACING_MODES } from 'react-html5-camera-photo';
import 'react-html5-camera-photo/build/css/index.css';

import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';

export function UploadModalCameraView({ multiple }: { multiple: boolean }) {
	const { onFileUpload } = useUploadManagerFilesContext();
	const { onReturnToBaseView } = useUploadManagerViewContext();

	const handleTakePhoto = useCallback(
		(dataUri: string) => {
			const byteString = atob(dataUri.split(',')[1]);
			const mimeString = dataUri.split(',')[0].split(':')[1].split(';')[0];

			const ab = new ArrayBuffer(byteString.length);
			const ia = new Uint8Array(ab);
			for (let i = 0; i < byteString.length; i++) {
				ia[i] = byteString.charCodeAt(i);
			}

			const blob = new Blob([ab], { type: mimeString });
			const file = new File([blob], `photo_${Date.now()}.jpg`, {
				type: mimeString,
			});
			onFileUpload(file);
			if (!multiple) {
				onReturnToBaseView();
			}
		},
		[multiple, onFileUpload, onReturnToBaseView],
	);

	return (
		<CameraPhoto
			onTakePhoto={handleTakePhoto}
			idealFacingMode={FACING_MODES.ENVIRONMENT}
			imageType="jpg"
			isImageMirror={false}
		/>
	);
}
