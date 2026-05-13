import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateMediaFileForm } from '../forms/create-media-file-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateMediaFileModal = NiceModal.create<{
	fileId: number;
	projectId: number;
}>(({ fileId, projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Связать файл">
			<CreateMediaFileForm
				projectId={projectId}
				fileId={fileId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
