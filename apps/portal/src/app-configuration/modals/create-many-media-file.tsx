import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateManyMediaFileForm } from '../forms/create-many-media-file-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateManyMediaFileModal = NiceModal.create<{
	ids: number[];
	projectId: number;
}>(({ ids, projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Связать файлы">
			<CreateManyMediaFileForm
				projectId={projectId}
				ids={ids}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
