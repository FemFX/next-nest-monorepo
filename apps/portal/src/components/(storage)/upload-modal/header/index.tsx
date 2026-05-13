import { ArrowLeft, Xmark } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';

import { UploadModalView } from '../types';

const uploadModalHeaderTitleMapper: Record<UploadModalView, string> = {
	[UploadModalView.Base]: 'Менеджер загрузки',
	[UploadModalView.Camera]: 'Фотография с камеры',
	[UploadModalView.Url]: 'Загрузка по ссылке',
	[UploadModalView.Storage]: 'Загрузка из диска',
};

export function UploadModalHeader({ onClose }: { onClose: () => void }) {
	const { currentView, onReturnToBaseView } = useUploadManagerViewContext();
	return (
		<>
			<div className="g-upload-dialog-header">
				<div
					className="g-upload-dialog-header__caption"
					id="upload-dialog-manager-title"
				>
					{currentView !== UploadModalView.Base && (
						<Button size="l" onClick={onReturnToBaseView} className="mr-4">
							<Icon data={ArrowLeft} />
						</Button>
					)}
					{uploadModalHeaderTitleMapper[currentView]}
				</div>
				<Button
					view="flat"
					size="l"
					className="g-upload-dialog-btn-close"
					onClick={onClose}
					aria-label="Закрыть менеджер загрузки"
				>
					<Icon data={Xmark} size={20} />
				</Button>
			</div>
			<div className="g-upload-dialog-divider" />
		</>
	);
}
