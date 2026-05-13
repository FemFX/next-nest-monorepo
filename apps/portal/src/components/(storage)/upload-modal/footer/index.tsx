import { Button } from '@gravity-ui/uikit';

import { useUploadManagerUploaderContext } from '@/components/(storage)/upload-modal/contexts/file-uploader-context';
import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';

import { UploadModalView } from '../types';

export function UploadModalFooter() {
	const { currentView } = useUploadManagerViewContext();
	const { uploadedFiles } = useUploadManagerFilesContext();
	const { loadingState } = useUploadManagerUploaderContext();
	if (
		currentView === UploadModalView.Camera ||
		currentView === UploadModalView.Storage ||
		currentView === UploadModalView.Url
	) {
		return null;
	}

	return (
		<>
			<div className="g-upload-dialog-divider" />
			<div className="g-upload-dialog-footer">
				<div className="g-upload-dialog-footer__children" />
				<div className="g-upload-dialog-footer__bts-wrapper">
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer_action_cancel">
						<Button
							type="reset"
							view="flat"
							size="l"
							width="max"
							loading={loadingState === 'uploading'}
						>
							Отменить
						</Button>
					</div>
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer__button_action_apply">
						<Button
							type="submit"
							view="action"
							size="l"
							width="max"
							className="g-upload-dialog-footer__button-apply"
							disabled={uploadedFiles.length === 0}
							loading={loadingState === 'uploading'}
						>
							{loadingState === 'uploading'
								? 'Загрузка...'
								: loadingState === 'done'
									? 'Завершить'
									: 'Загрузить'}
						</Button>
					</div>
				</div>
			</div>
		</>
	);
}
