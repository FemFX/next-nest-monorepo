import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';

import { UploadModalView } from '../types';
import { UploadModalBaseView } from './views/base';
import { UploadModalCameraView } from './views/camera';
import { UploadModalByStorageView } from './views/storage';
import { UploadModalByUrlView } from './views/url';

export function UploadModalBody({ multiple }: { multiple: boolean }) {
	const { currentView } = useUploadManagerViewContext();

	if (currentView === UploadModalView.Url) {
		return <UploadModalByUrlView />;
	}
	if (currentView === UploadModalView.Storage) {
		return <UploadModalByStorageView />;
	}

	return (
		<div className="g-upload-dialog-body">
			{currentView === UploadModalView.Base && (
				<UploadModalBaseView multiple={multiple} />
			)}
			{currentView === UploadModalView.Camera && (
				<UploadModalCameraView multiple={multiple} />
			)}
		</div>
	);
}
